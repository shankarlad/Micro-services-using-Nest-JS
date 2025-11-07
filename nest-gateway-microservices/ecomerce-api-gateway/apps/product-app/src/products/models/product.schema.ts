import { AbstractDocument } from "@app/common";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({versionKey: false})
export class ProductDocument extends AbstractDocument {
    @Prop()
    name: string;

    @Prop()
    description: string;

    @Prop()
    price: number;
    
    @Prop({default: Date.now})
    created_at: Date;
}

export const ProductSchema = SchemaFactory.createForClass(ProductDocument)