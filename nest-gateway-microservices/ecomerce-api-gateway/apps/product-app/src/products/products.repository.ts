import { AbstractRepository } from "@app/common";
import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { ProductDocument } from "./models/product.schema";

@Injectable()
export class ProductsRepository extends AbstractRepository<ProductDocument> {
    protected readonly logger = new Logger(ProductsRepository.name);

    constructor(@InjectModel(ProductDocument.name) userModel: Model<ProductDocument>){
        super(userModel);
    }
}