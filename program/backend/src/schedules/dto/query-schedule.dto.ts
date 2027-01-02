import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class QueryScheduleDto {
  @IsOptional() @Type(() => Number) @IsInt() doctorId?: number;
  @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(6) day?: number;
}
