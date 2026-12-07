import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SparePart } from './spare-part.entity.js';
import { CreatePartDto } from './dto/create-part.dto.js';
import { UpdatePartDto } from './dto/update-part.dto.js';

@Injectable()
export class PartsService {
  constructor(
    @InjectRepository(SparePart)
    private readonly partsRepo: Repository<SparePart>,
  ) {}

  findAll() {
    return this.partsRepo.find();
  }

  create(dto: CreatePartDto) {
    return this.partsRepo.save(this.partsRepo.create(dto));
  }

  async update(id: number, dto: UpdatePartDto) {
    const part = await this.partsRepo.findOne({ where: { id } });
    if (!part) throw new NotFoundException('Pièce introuvable');

    Object.assign(part, dto);
    return this.partsRepo.save(part);
  }

  async remove(id: number) {
    const part = await this.partsRepo.findOne({ where: { id } });
    if (!part) throw new NotFoundException('Pièce introuvable');

    await this.partsRepo.remove(part);
    return { message: 'Pièce supprimée' };
  }
}