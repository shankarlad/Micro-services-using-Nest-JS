import { IsArray, IsDate, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';


export class CreateOrderDto {
  
  @IsArray()
  @IsString({ each: true })
  products: string[];

  @IsString()
  @IsNotEmpty()
  user: string;

  @IsNumber()
  @IsNotEmpty()
  totalPrice: number;

  @IsDate()
  @IsOptional()
  created_at: Date;
}
