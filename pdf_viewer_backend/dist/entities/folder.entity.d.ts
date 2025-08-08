import { File } from './file.entity';
export declare class Folder {
    id: number;
    name: string;
    createdAt: Date;
    files: File[];
}
