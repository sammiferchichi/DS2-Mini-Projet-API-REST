import { Controller, Get, NotFoundException, UseGuards } from '@nestjs/common';
import { Role } from '../common/enums/role.enum.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async profile(@CurrentUser() user: { id: number; role: Role }) {
    const found = await this.usersService.findById(user.id);
    if (!found) throw new NotFoundException('Utilisateur introuvable');

    const { password, ...safeUser } = found;
    return safeUser;
  }
}