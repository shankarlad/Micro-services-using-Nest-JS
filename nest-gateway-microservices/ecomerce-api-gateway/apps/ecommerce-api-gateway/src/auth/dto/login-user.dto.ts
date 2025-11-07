import { IsEmail, IsNotEmpty, IsString } from "class-validator";


export class LoginUserDto {
    @IsEmail()
    @IsString()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    password: string;
}

export interface IUser {
    id: string;
    email: string;
    name: string;
}