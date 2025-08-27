import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { PostService } from './post.service';
import { Post as PostInterface } from './interface/post.interface';
import { CreatePost } from './dto/create-post.dto';
import { UpdatePost } from './dto/update-post.dto';

@Controller('post')
export class PostController {
    constructor (private postServices:PostService) {}

    @Get("all")
   async getAllImages():Promise<PostInterface[]> {
        return this.postServices.getAll();
    }

    @Get("id")
    async getById(@Param("id", ParseIntPipe) id:number):Promise<PostInterface | undefined> {
        return this.postServices.findById(id)
    }

    @Post()
    @HttpCode(HttpStatus.OK)
    async createNewPost(@Body() newPost:CreatePost):Promise<PostInterface[]> {
      return this.postServices.create(newPost);
    }

    @Put("id")
    async updatePost(@Param("id", ParseIntPipe) id:number, @Body() newUpdate:UpdatePost):Promise<PostInterface | undefined> {
        return this.postServices.update(id, newUpdate)
    }

    @Delete("id")
    @HttpCode(HttpStatus.NO_CONTENT)
    async deletePost(@Param("id", ParseIntPipe) id:number):Promise<void> {
        this.postServices.remove(id)
    }
}
