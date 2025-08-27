import { Inject, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Image } from './entities/image.entity';
import { Post as PostInterface } from './interface/post.interface';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class PostService {
    private data:PostInterface[] = [];

    constructor (
        @InjectRepository(Image)
        private imageRepo: Repository<Image>
    ) {}

    async getAll():Promise<Image[]> {
        const allPosts = await this.imageRepo.find();
        if (allPosts.length < 1) return [];

        return allPosts;
    }

    async findById(id:number):Promise<Image | undefined> {
        try {
            const findImage = await this.imageRepo.findOne({where:{id}});
    
            if (!findImage) {
                // return findImage;
                console.log(findImage);
                
                throw new NotFoundException("Post not found")
            }
            console.log(findImage);
            
            return findImage;
        } catch (err) {
            if (err instanceof Error) {
                console.log(err.message);
                
                throw new NotFoundException(err.message)
                // throw new InternalServerErrorException(err.message);
            }
            // return [];
            // throw new InternalServerErrorException("Please try again later")
        }
    }

    async create(createImageData:Partial<Image>):Promise<Image[]> {

        try {

            const newImage = this.imageRepo.create({
                author: createImageData.author,
                mimeType:createImageData.mimeType,
                size: createImageData.size,
                name:createImageData.name,
            });
    
            await this.imageRepo.save(newImage);
            this.data.push(newImage);
    
           return this.imageRepo.find();
        } catch (err) {
            if (err instanceof Error) {
                throw new InternalServerErrorException(err.message);
            }
            return [];
        }
    }

    async update(id:number, imageData:Omit<Image, "mimeType" | "size">):Promise<Image | undefined> {
        
        try {
             const findPost = await this.imageRepo.findOneBy({id});

        if (!findPost) {
            throw new NotFoundException("Post not found")
        }

        if (findPost?.name) {
            findPost.name = imageData.name
        }

        if (findPost?.author) {
            findPost.author = imageData.author
        }

        return this.imageRepo.save(findPost);
        } catch (err) {
            if (err instanceof Error) {
                throw new NotFoundException(err.message)
            }
        }
    }

    async remove(id:number):Promise<void> {

        try {

        const findPost = await this.imageRepo.findBy({id});
        if (!findPost) throw new NotFoundException("Post does not exist")

        await this.imageRepo.remove(findPost)
        } catch (err) {
            if (err instanceof Error) {
                throw new NotFoundException(err.message);                
            }
        }
    }
}
