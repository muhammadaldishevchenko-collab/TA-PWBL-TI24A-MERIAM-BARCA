import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { PHONE_REGEX } from '../../common/constants';

export class CreateMcuBookingDto {
  @Type(() => Number)
  @IsInt({ message: 'Paket MCU wajib dipilih' })
  mcuPackageId: number;

  @IsDateString(
    {},
    { message: 'Tanggal rencana tidak valid (format YYYY-MM-DD)' },
  )
  plannedDate: string;

  @IsString()
  @IsNotEmpty({ message: 'Nama lengkap wajib diisi' })
  @MaxLength(150)
  patientName: string;

  @Matches(PHONE_REGEX, { message: 'Nomor HP tidak valid' })
  patientPhone: string;

  @IsOptional()
  @IsEmail({}, { message: 'Format email tidak valid' })
  patientEmail?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;
}
