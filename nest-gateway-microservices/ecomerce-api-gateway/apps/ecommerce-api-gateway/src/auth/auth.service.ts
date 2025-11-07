import { Injectable, UnauthorizedException } from '@nestjs/common';
import { IUser, LoginUserDto } from './dto/login-user.dto';
import { UsersService } from '../users/users.service';
import { lastValueFrom } from 'rxjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) {}

    async validateUser(loginUserDto:LoginUserDto) {
        let user =  await lastValueFrom( 
            this.usersService.findOneByEmail(loginUserDto.email)
        );
        if(user && user.password === loginUserDto.password) {
            return {
                id: user._id,
                email: user.email,
                name: user.name
            };
        }
        return null;
    }

    async signIn(user:IUser){
        let tokenPayload = {
            sub:user.id,
            userName:user.name,
            userEmail:user.email
        };
        const accessToken = await this.jwtService.sign(tokenPayload);

        return {accessToken}
    }

    async authenticate(loginUserDto: LoginUserDto) {
        let user = await this.validateUser(loginUserDto);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        let authResult = await this.signIn(user);

        return authResult
    }
}
