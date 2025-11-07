import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsRepository } from './products.repository';
import { BuyProductDto } from './dto/buy-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}
  create(createProductDto: CreateProductDto) {
    return  this.productsRepository.create(createProductDto);
  }

  findAll() {
    return this.productsRepository.findAll({});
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

  buyProduct(buyProductDto: BuyProductDto) {
    return this.productsRepository.getSelectedProductDetails({_id: {$in: buyProductDto.ids}});
  }
}
