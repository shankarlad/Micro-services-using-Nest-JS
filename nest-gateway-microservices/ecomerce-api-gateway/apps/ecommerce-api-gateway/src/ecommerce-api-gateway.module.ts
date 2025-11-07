import { Module } from '@nestjs/common';
import { EcommerceApiGatewayController } from './ecommerce-api-gateway.controller';
import { EcommerceApiGatewayService } from './ecommerce-api-gateway.service';
import { UsersModule } from './users/users.module';
import { OrdersModule } from './orders/orders.module';
import { ProductsModule } from './products/products.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [UsersModule, OrdersModule, ProductsModule, AuthModule],
  controllers: [EcommerceApiGatewayController],
  providers: [EcommerceApiGatewayService],
})
export class EcommerceApiGatewayModule {}
