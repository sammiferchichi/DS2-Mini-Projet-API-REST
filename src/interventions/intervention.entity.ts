import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';

import { Device } from '../devices/device.entity.js';
import { User } from '../users/user.entity.js';
import { SparePart } from '../parts/spare-part.entity.js';

@Entity()
export class Intervention {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  date: Date;

  @Column()
  description: string;

  @ManyToOne(() => Device, (device) => device.interventions, {
    onDelete: 'CASCADE',
  })
  device: Relation<Device>;

  @ManyToOne(() => User, (user) => user.interventions)
  technician: Relation<User>;

  @ManyToMany(() => SparePart)
  @JoinTable()
  spareParts: SparePart[];
}