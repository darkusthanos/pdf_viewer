import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileController } from './file.controller';
import { FileService } from './file.service';
import { File } from '../entities/file.entity';
import { Folder } from '../entities/folder.entity';

@Module({
    imports: [TypeOrmModule.forFeature([File, Folder])],
    controllers: [FileController],
    providers: [FileService],
})
export class FileModule { }