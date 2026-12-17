import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class QueryDoctorDto {
  @IsOptional() @IsString() search?: string;     // nama dokter
  @IsOptional() @IsString() specialty?: string;  // slug poli
  @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(6)
  day?: number;                                  // hari praktik 0-6
}