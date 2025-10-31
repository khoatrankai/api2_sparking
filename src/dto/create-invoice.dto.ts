import { IsString, IsNumber, IsOptional, IsObject } from 'class-validator';

export class InvoiceDto {
  @IsString()
  keyMaster: string; // map với refid trong DB

  @IsOptional()
  @IsObject()
  InvoiceData?: Record<string, any> | null;

  @IsNumber()
  ResultCode: number;
}