import { Inject, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ClientProxy } from '@nestjs/microservices';
import { BuyProductDto } from './dto/buy-product.dto';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class ProductsService {
  constructor(@Inject('PRODUCTS_CLIENT') private readonly productsClient:ClientProxy,
@Inject('ORDERS_CLIENT') private readonly ordersClient:ClientProxy){}
  create(createProductDto: CreateProductDto) {
    return this.productsClient.send('produts.createProduct', createProductDto);
  }

  findAll() {
    return this.productsClient.send('products.findAllProducts',{});
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }

  // buyProduct(buyProductDto: BuyProductDto) {
  //   this.productsClient.send('products.buyProduct', buyProductDto).subscribe((products) => {
  //     const totalPrice = products.reduce((total, product) => total + product.price, 0);

  //     const createOrderDto = {
  //       products: products.map(product => ( product._id )),
  //       user: "672e46315eedfa27fb82b55d",
  //       totalPrice
  //     };
  //     this.ordersClient.send('orders.createOrder', createOrderDto ).subscribe((order) => {
  //       console.log('orders',order);
  //       return 'order created';
  //     })
  //   })
  // }

  // async buyProduct(buyProductDto: BuyProductDto) {
  //   const products = await this.productsClient.send('products.buyProduct', buyProductDto).toPromise();
  //   const totalPrice = products.reduce((total, product) => total + product.price, 0);
  //   const createOrderDto = {
  //     products: products.map(product => ( product._id )),
  //     user: "672e46315eedfa27fb82b55d",
  //     totalPrice
  //   };
  //   return this.ordersClient.send('orders.createOrder', createOrderDto ).toPromise();
  // }

  async buyProduct(buyProductDto: BuyProductDto) {
    const products = await lastValueFrom(
      this.productsClient.send('products.buyProduct', buyProductDto)
    );
  
    const totalPrice = products.reduce((total, product) => total + product.price, 0);
    const createOrderDto = {
      products: products.map(product => product._id),
      user: "672e46315eedfa27fb82b55d",
      totalPrice
    };
  
    const order = await lastValueFrom(
      this.ordersClient.send('orders.createOrder', createOrderDto)
    );
  
    return order; 
  }

}
