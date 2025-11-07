import { IsDate, IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateUserDto{
    @IsEmail()
    @IsString()
    email: string;

    @IsString()
    password: string;

    @IsNotEmpty()
    @IsString()
    name: string

    @IsDate()
    @IsOptional()
    created_at: Date
}