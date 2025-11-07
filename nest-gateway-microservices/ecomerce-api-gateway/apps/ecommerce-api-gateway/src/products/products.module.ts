import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [ClientsModule.register([
    {
      name: 'PRODUCTS_CLIENT',
      transport: Transport.TCP,
      options: {
        port: 3002
      }
    },
    {
      name: 'ORDERS_CLIENT',
      transport: Transport.TCP,
      options: {
        port: 3003
      }
    }
  ])],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
