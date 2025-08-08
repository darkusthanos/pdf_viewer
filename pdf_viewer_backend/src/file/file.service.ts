import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { File } from '../entities/file.entity';
import { Folder } from '../entities/folder.entity';
import { BadRequestException } from '@nestjs/common';


@Injectable()
export class FileService {
    constructor(
        @InjectRepository(File) private fileRepository: Repository<File>,
        @InjectRepository(Folder) private folderRepository: Repository<Folder>,
    ) { }

    async uploadFile(file: Express.Multer.File, folderId?: number): Promise<File> {
        if (!file) {
            throw new BadRequestException('No file uploaded');
        }

        if (folderId && folderId <= 0) {
            throw new BadRequestException('Invalid folderId');
        }

        const folder = folderId
            ? await this.folderRepository.findOneBy({ id: folderId })
            : await this.folderRepository.findOneBy({ id: 1 });

        if (!folder) {
            throw new BadRequestException(`Folder with ID ${folderId || 1} not found`);
        }

        const existingFile = await this.fileRepository.findOneBy({
            name: file.originalname,
            folder: { id: folder.id },
        });
        if (existingFile) {
            throw new BadRequestException(`File with name "${file.originalname}" already exists in this folder`);
        }

        const newFile = this.fileRepository.create({
            name: file.originalname,
            path: `/uploads/${file.originalname}`,
            folder: folder,
            uploadedAt: new Date(),
        });

        const savedFile = await this.fileRepository.save(newFile);
        console.log('Saved file:', savedFile);
        return savedFile;
    }
    async getFolders(): Promise<Folder[]> {
        return this.folderRepository.find();
    }

    async getFiles(folderId?: number): Promise<Partial<File>[]> {
        if (folderId) {
            const folder = await this.folderRepository.findOneBy({ id: folderId });
            if (!folder) throw new BadRequestException(`Folder with ID ${folderId} not found`);

            const files = await this.fileRepository.find({
                where: { folder: { id: folderId } },
                relations: ['folder'],
            });

            return files.map(file => ({
                id: file.id,
                name: file.name,
                path: file.path,
                uploadedAt: file.uploadedAt,
                folderId: file.folder.id,
            }));
        }

        const files = await this.fileRepository.find({ relations: ['folder'] });

        return files.map(file => ({
            id: file.id,
            name: file.name,
            path: file.path,
            uploadedAt: file.uploadedAt,
            folderId: file.folder.id,
        }));
    }


    async createFolder(name: string): Promise<Folder> {
        const existingFolder = await this.folderRepository.findOneBy({ name });
        if (existingFolder) throw new BadRequestException(`Folder with name "${name}" already exists`);
        const newFolder = this.folderRepository.create({ name, createdAt: new Date() });
        return this.folderRepository.save(newFolder);
    }
}