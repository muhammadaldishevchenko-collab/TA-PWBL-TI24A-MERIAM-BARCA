import { Matches } from 'class-validator';
import { PHONE_REGEX } from '../../common/constants';

export class CancelAppointmentDto {
  @Matches(PHONE_REGEX, { message: 'Nomor HP tidak valid' })
  patientPhone: string;
}
