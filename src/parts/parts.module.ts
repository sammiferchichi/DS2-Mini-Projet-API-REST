import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SparePart } from './spare-part.entity.js';
import { PartsController } from './parts.controller.js';
import { PartsService } from './parts.service.js';



@Module({
  imports: [TypeOrmModule.forFeature([SparePart])],
  controllers: [PartsController],
  providers: [PartsService],
})


export class PartsModule {}