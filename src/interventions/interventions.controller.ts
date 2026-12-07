import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { Role } from '../common/enums/role.enum.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { InterventionsService } from './interventions.service.js';
import { CreateInterventionDto } from './dto/create-intervention.dto.js';

@Controller('interventions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InterventionsController {
  constructor(private readonly interventionsService: InterventionsService) {}

  @Post()
  @Roles(Role.TECH)
  create(
    @Body() dto: CreateInterventionDto,
    @CurrentUser() user: { id: number; role: Role },
  ) {
    return this.interventionsService.create(dto, user.id);
  }
}