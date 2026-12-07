import { IsEnum, IsOptional } from 'class-validator';
import { DeviceGrade } from '../../common/enums/device-grade.enum.js';
import { DeviceStatus } from '../../common/enums/device-status.enum.js';

export class UpdateDeviceDto {
  @IsOptional()
  @IsEnum(DeviceStatus)
  status?: DeviceStatus;

  @IsOptional()
  @IsEnum(DeviceGrade)
  grade?: DeviceGrade;
}