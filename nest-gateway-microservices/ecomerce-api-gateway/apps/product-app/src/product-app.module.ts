import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { LoggerModule } from '@app/common';

@Module({
  imports: [ProductsModule,LoggerModule],
  controllers: [],
  providers: [],
})
export class ProductAppModule {}
