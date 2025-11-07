import { AbstractDocument } from "@app/common";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({ versionKey: false })
export class OrderDocument extends AbstractDocument {

    @Prop()
    products: string[];

    @Prop()
    user: string;

    @Prop()
    totalPrice: number;

    @Prop({ default: Date.now })
    created_at: Date;
}

export const OrderSchema = SchemaFactory.createForClass(OrderDocument);
