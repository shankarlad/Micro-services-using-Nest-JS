import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtauthGuard implements CanActivate {
  constructor(private readonly jwtService:JwtService){}
  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authorization = request.headers.authorization;

    if (!authorization) {
      throw new UnauthorizedException('You are not authorized');
    }

    const token = authorization.split(' ')[1];
    if(!token){
      throw new UnauthorizedException('Your Not Authorized');
    }

    try {
      const tokenPayload = await this.jwtService.verifyAsync(token);
      request['user'] = tokenPayload;
      return true;
    } catch (error) {
      throw new UnauthorizedException('Your Not Authorized');
    }
  }
}
