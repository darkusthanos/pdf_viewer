import { Folder } from './folder.entity';
export declare class File {
    id: number;
    name: string;
    path: string;
    uploadedAt: Date;
    folder: Folder;
}
