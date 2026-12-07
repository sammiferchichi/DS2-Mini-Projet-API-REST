import {
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service.js';
import { Role } from '../common/enums/role.enum.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto, requester?: { role: Role } | null) {
    if (await this.usersService.findByEmail(dto.email)) {
      throw new ConflictException('Email déjà utilisé');
    }

    let role = Role.TECH;
    if (dto.role === Role.ADMIN) {
      if (requester?.role !== Role.ADMIN) {
        throw new ForbiddenException('Seul un admin peut créer un admin');
      }
      role = Role.ADMIN;
    }

    const hash = await bcrypt.hash(dto.password, 10);
    const user = await this.usersService.create({
      ...dto,
      password: hash,
      role,
    });

    const { password, ...safeUser } = user;
    return safeUser;
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const payload = { sub: user.id, role: user.role };
    return { access_token: await this.jwtService.signAsync(payload) };
  }
}