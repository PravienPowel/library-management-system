import { Type } from 'class-transformer';
import { IsDateString, IsInt, Matches } from 'class-validator';

export class CreateBookingDto {
  @Type(() => Number)
  @IsInt()
  spaceId: number;

  // like 2026-12-05
  @IsDateString()
  date: string;

  // 24-hour time like 14:30
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'startTime must be HH:MM' })
  startTime: string;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'endTime must be HH:MM' })
  endTime: string;
}