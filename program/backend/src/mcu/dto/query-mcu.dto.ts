import { IsOptional, IsString } from 'class-validator';

export class QueryMcuDto {
  @IsOptional() @IsString() search?: string;
}
