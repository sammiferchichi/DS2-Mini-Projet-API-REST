import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from '../common/enums/role.enum.js';
import { Intervention } from '../interventions/intervention.entity.js';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  username: string;

  @Column({ type: 'enum', enum: Role, default: Role.TECH })
  role: Role;

  @OneToMany(() => Intervention, (intervention) => intervention.technician)
  interventions: Intervention[];
}