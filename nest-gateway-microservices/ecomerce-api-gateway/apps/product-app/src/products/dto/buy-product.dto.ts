import { IsArray,IsString } from "class-validator";

export class BuyProductDto {
    @IsArray()
    @IsString({ each: true })
    ids: string[]
}
