import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SparePart } from './spare-part.entity.js'


@Module({
  imports: [TypeOrmModule.forFeature([SparePart])],
})

export class PartsModule {}

