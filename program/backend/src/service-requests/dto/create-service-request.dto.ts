import {
  IsEnum,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { PHONE_REGEX } from '../../common/constants';
import { ServiceRequestType } from '../../common/enums';

export class CreateServiceRequestDto {
  @IsEnum(ServiceRequestType, { message: 'Jenis layanan tidak valid' })
  type: ServiceRequestType;

  @IsString()
  @IsNotEmpty({ message: 'Nama wajib diisi' })
  @MaxLength(150)
  patientName: string;

  @Matches(PHONE_REGEX, { message: 'Nomor HP tidak valid' })
  phone: string;

  @IsString()
  @IsNotEmpty({ message: 'Pesan wajib diisi' })
  @MaxLength(1000)
  message: string;
}
