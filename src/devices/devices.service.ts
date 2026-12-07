import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Device } from './device.entity.js';
import { CreateDeviceDto } from './dto/create-device.dto.js';
import { UpdateDeviceDto } from './dto/update-device.dto.js'; // NOUVEAU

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

  // NOUVEAU : toute cette méthode
  async update(id: number, dto: UpdateDeviceDto) {
    const device = await this.devicesRepo.findOne({ where: { id } });
    if (!device) throw new NotFoundException('Appareil introuvable');

    Object.assign(device, dto);
    return this.devicesRepo.save(device);
  }

  async remove(id: number) {
    const device = await this.devicesRepo.findOne({ where: { id } });
    if (!device) throw new NotFoundException('Appareil introuvable');

    await this.devicesRepo.remove(device);
    return { message: 'Appareil supprimé' };
  }
}