import { FileService } from './file.service';
export declare class FileController {
    private readonly fileService;
    constructor(fileService: FileService);
    uploadFile(file: Express.Multer.File, folderId: number): Promise<{
        message: string;
        result: import("../entities/file.entity").File;
    }>;
    getFolders(): Promise<import("../entities/folder.entity").Folder[]>;
    getFiles(folderId?: number): Promise<Partial<import("../entities/file.entity").File>[]>;
    createFolder(name: string): Promise<{
        message: string;
        folder: import("../entities/folder.entity").Folder;
    }>;
}
