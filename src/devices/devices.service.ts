import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Device } from './device.entity.js';
import { CreateDeviceDto } from './dto/create-device.dto.js';

@Injectable()
export class DevicesService {
  constructor(
    @InjectRepository(Device)
    private readonly devicesRepo: Repository<Device>,
  ) {}

  async create(dto: CreateDeviceDto) {
    const exists = await this.devicesRepo.findOne({
      where: { serialNumber: dto.serialNumber },
    });
    if (exists) {
      throw new ConflictException('Numéro de série déjà enregistré');
    }
    return this.devicesRepo.save(this.devicesRepo.create(dto));
  }

  findAll() {
    return this.devicesRepo.find();
  }

  async remove(id: number) {
    const device = await this.devicesRepo.findOne({ where: { id } });
    if (!device) throw new NotFoundException('Appareil introuvable');

    await this.devicesRepo.remove(device);
    return { message: 'Appareil supprimé' };
  }
}