"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateFoldersAndFiles1754041736983 = void 0;
class CreateFoldersAndFiles1754041736983 {
    name = 'CreateFoldersAndFiles1754041736983';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "folder" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_6278a41a706740c94c02e288df8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "file" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "path" character varying NOT NULL, "uploadedAt" TIMESTAMP NOT NULL DEFAULT now(), "folderId" integer, CONSTRAINT "PK_36b46d232307066b3a2c9ea3a1d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "file" ADD CONSTRAINT "FK_3563fb0d3e9557359f541ac77da" FOREIGN KEY ("folderId") REFERENCES "folder"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`INSERT INTO "folder" ("name") VALUES ('Общая'), ('Финансы')`);
        await queryRunner.query(`INSERT INTO "file" ("name", "path", "folderId") VALUES ('Отчёт_1.pdf', '/uploads/report1.pdf', 1), ('Отчёт_2.pdf', '/uploads/report2.pdf', 2)`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "file" DROP CONSTRAINT "FK_3563fb0d3e9557359f541ac77da"`);
        await queryRunner.query(`DROP TABLE "file"`);
        await queryRunner.query(`DROP TABLE "folder"`);
    }
}
exports.CreateFoldersAndFiles1754041736983 = CreateFoldersAndFiles1754041736983;
//# sourceMappingURL=1754041736983-CreateFoldersAndFiles.js.map