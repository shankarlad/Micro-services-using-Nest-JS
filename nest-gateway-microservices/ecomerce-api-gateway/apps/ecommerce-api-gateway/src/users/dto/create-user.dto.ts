import { IsDate, IsEmail, IsNotEmpty, IsOptional, IsString, isString, IsStrongPassword } from "class-validator";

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