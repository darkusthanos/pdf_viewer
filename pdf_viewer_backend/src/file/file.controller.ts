import { Controller, Post, UploadedFile, UseInterceptors, Body } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileService } from './file.service';
import { diskStorage } from 'multer';
import { Get, Query } from '@nestjs/common';

@Controller('file')
export class FileController {
    constructor(private readonly fileService: FileService) { }

    @Post('upload')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, cb) => {
                    cb(null, file.originalname);
                },
            }),
        }),
    )
    async uploadFile(@UploadedFile() file: Express.Multer.File, @Body('folderId') folderId: number,) {
        console.log('Received file:', file);
        if (!file) {
            throw new Error('No file received');
        }
        const result = await this.fileService.uploadFile(file, folderId);
        return { message: 'File uploaded successfully', result };
    }

    @Get('folders')
    async getFolders() {
        return this.fileService.getFolders();
    }

    @Get('files')
    async getFiles(@Query('folderId') folderId?: number) {
        return this.fileService.getFiles(folderId);
    }
    
    @Post('folders')
    async createFolder(@Body('name') name: string) {
        const folder = await this.fileService.createFolder(name);
        return { message: 'Folder created successfully', folder };
    }
}