"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const file_entity_1 = require("../entities/file.entity");
const folder_entity_1 = require("../entities/folder.entity");
const common_2 = require("@nestjs/common");
let FileService = class FileService {
    fileRepository;
    folderRepository;
    constructor(fileRepository, folderRepository) {
        this.fileRepository = fileRepository;
        this.folderRepository = folderRepository;
    }
    async uploadFile(file, folderId) {
        if (!file) {
            throw new common_2.BadRequestException('No file uploaded');
        }
        if (folderId && folderId <= 0) {
            throw new common_2.BadRequestException('Invalid folderId');
        }
        const folder = folderId
            ? await this.folderRepository.findOneBy({ id: folderId })
            : await this.folderRepository.findOneBy({ id: 1 });
        if (!folder) {
            throw new common_2.BadRequestException(`Folder with ID ${folderId || 1} not found`);
        }
        const existingFile = await this.fileRepository.findOneBy({
            name: file.originalname,
            folder: { id: folder.id },
        });
        if (existingFile) {
            throw new common_2.BadRequestException(`File with name "${file.originalname}" already exists in this folder`);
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
    async getFolders() {
        return this.folderRepository.find();
    }
    async getFiles(folderId) {
        if (folderId) {
            const folder = await this.folderRepository.findOneBy({ id: folderId });
            if (!folder)
                throw new common_2.BadRequestException(`Folder with ID ${folderId} not found`);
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
    async createFolder(name) {
        const existingFolder = await this.folderRepository.findOneBy({ name });
        if (existingFolder)
            throw new common_2.BadRequestException(`Folder with name "${name}" already exists`);
        const newFolder = this.folderRepository.create({ name, createdAt: new Date() });
        return this.folderRepository.save(newFolder);
    }
};
exports.FileService = FileService;
exports.FileService = FileService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(file_entity_1.File)),
    __param(1, (0, typeorm_1.InjectRepository)(folder_entity_1.Folder)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], FileService);
//# sourceMappingURL=file.service.js.map