import { AbstractRepository } from "@app/common";
import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { OrderDocument } from "./models/order.schema";

@Injectable()
export class OrdersRepository extends AbstractRepository<OrderDocument> {
    protected readonly logger = new Logger(OrdersRepository.name);

    constructor(@InjectModel(OrderDocument.name) userModel: Model<OrderDocument>){
        super(userModel);
    }
}