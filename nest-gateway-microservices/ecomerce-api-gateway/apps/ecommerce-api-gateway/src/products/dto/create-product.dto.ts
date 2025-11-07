import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    description: string;
 
    @IsNumber()
    @IsNotEmpty()
    price: number;

    @IsDate()
    @IsOptional()
    created_at: Date
}
