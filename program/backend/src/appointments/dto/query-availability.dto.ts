import { Type } from 'class-transformer';
import { IsInt, Matches } from 'class-validator';

export class QueryAvailabilityDto {
  @Type(() => Number)
  @IsInt({ message: 'scheduleId wajib berupa angka' })
  scheduleId: number;

  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'date harus berformat YYYY-MM-DD',
  })
  date: string;
}
