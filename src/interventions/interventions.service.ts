import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource, In } from 'typeorm';
import { DeviceStatus } from '../common/enums/device-status.enum.js';
import { Device } from '../devices/device.entity.js';
import { SparePart } from '../parts/spare-part.entity.js';
import { User } from '../users/user.entity.js';
import { Intervention } from './intervention.entity.js';
import { CreateInterventionDto } from './dto/create-intervention.dto.js';

@Injectable()
export class InterventionsService {
  constructor(private readonly dataSource: DataSource) {}

  async create(dto: CreateInterventionDto, userId: number) {
    // Tout ce qui est dans ce callback est une seule transaction :
    // si une erreur est levée, TypeORM annule tout automatiquement.
    return this.dataSource.transaction(async (manager) => {
      // 1. L'appareil existe ?
      const device = await manager.findOne(Device, {
        where: { id: dto.deviceId },
      });
      if (!device) throw new NotFoundException('Appareil introuvable');

      // 2. Les pièces existent et ont du stock ?
      const ids = [...new Set(dto.partIds ?? [])];
      const parts = ids.length
        ? await manager.find(SparePart, { where: { id: In(ids) } })
        : [];
      if (parts.length !== ids.length) {
       // throw new NotFoundException('Pièce introuvable');
       throw new BadRequestException('Pièce introuvable');
      }

      for (const part of parts) {
        if (part.stock < 1) {
          throw new BadRequestException(
            `Stock insuffisant pour ${part.name}`,
          );
        }
        part.stock -= 1;
      }
      await manager.save(parts);

      // 3. L'appareil passe en REPAIRING
      device.status = DeviceStatus.REPAIRING;
      await manager.save(device);

      // 4. Création de l'intervention, signée par le technicien du token
      const intervention = manager.create(Intervention, {
        description: dto.description,
        device,
        technician: { id: userId } as User,
        spareParts: parts,
      });
      return manager.save(intervention);
    });
  }
}