import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { Product } from 'apps/product-app/src/products/dto/product.dto';
import { DatabaseModule } from '@app/common';
import { OrderDocument, OrderSchema } from './models/order.schema';
import { OrdersRepository } from './orders.repository';

@Module({
  imports: [
    DatabaseModule,
    DatabaseModule.forFeature([{name:OrderDocument.name, schema:OrderSchema}])
  ],
  controllers: [OrdersController],
  providers: [OrdersService,OrdersRepository],
})
export class OrdersModule {}
