import { Module } from '@nestjs/common';
import { OrdersModule } from './orders/orders.module';
import { LoggerModule } from '@app/common';

@Module({
  imports: [OrdersModule,LoggerModule],
  controllers: [],
  providers: [],
})
export class OrderAppModule {}
