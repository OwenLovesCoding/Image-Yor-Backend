import { Transform } from "class-transformer";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Image {
    @PrimaryGeneratedColumn()
    id?:number

     @Column()
        author:string
    
        @Column()
        mimeType:string
    
        @Column()
        size:number
    
        @Column()
        name:string

        @CreateDateColumn()
        createdAt?:Date

        @UpdateDateColumn()
        updatedAt?:Date
}