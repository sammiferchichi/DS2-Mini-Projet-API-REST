import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Intervention } from './intervention.entity.js'
@Module({
  imports: [TypeOrmModule.forFeature([Intervention])],
})

export class InterventionsModule {}


