import { IsInt, IsNotEmpty, IsNumber, isString, IsString, Min, MinLength} from "class-validator";

export class UpdatePost {

    // @IsNumber()
    // id?:number

    @IsString()
    author:string

    // @IsNotEmpty()
    // @IsString()
    // mimeType:string

    // @IsInt()
    // @Min(1)
    // size:number

    @IsString()
    @MinLength(5)
    name:string

    // @IsNotEmpty()
    // createdAt?:Date

    // @IsNotEmpty()
    // updatedAt?:Date
}