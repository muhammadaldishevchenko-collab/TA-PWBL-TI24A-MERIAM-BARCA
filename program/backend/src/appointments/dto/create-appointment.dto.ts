import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { PHONE_REGEX } from '../../common/constants';

export class CreateAppointmentDto {
  @Type(() => Number)
  @IsInt({ message: 'Jadwal praktik wajib dipilih' })
  scheduleId: number;

  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Tanggal harus berformat YYYY-MM-DD',
  })
  appointmentDate: string;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: 'Jam slot harus berformat HH:mm',
  })
  slotTime: string;

  @IsString()
  @IsNotEmpty({ message: 'Nama lengkap wajib diisi' })
  @MaxLength(150)
  patientName: string;

  @Matches(PHONE_REGEX, { message: 'Nomor HP tidak valid' })
  patientPhone: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  complaint?: string;
}
