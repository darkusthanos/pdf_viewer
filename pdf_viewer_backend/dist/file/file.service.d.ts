import { Repository } from 'typeorm';
import { File } from '../entities/file.entity';
import { Folder } from '../entities/folder.entity';
export declare class FileService {
    private fileRepository;
    private folderRepository;
    constructor(fileRepository: Repository<File>, folderRepository: Repository<Folder>);
    uploadFile(file: Express.Multer.File, folderId?: number): Promise<File>;
    getFolders(): Promise<Folder[]>;
    getFiles(folderId?: number): Promise<Partial<File>[]>;
    createFolder(name: string): Promise<Folder>;
}
