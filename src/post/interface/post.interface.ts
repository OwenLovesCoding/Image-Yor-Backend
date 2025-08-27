export interface Post {
    id?:number;
    name:string;
    size:number;
    author:string;
    createdAt?:Date;
    mimeType:string;
    updatedAt?:Date
}