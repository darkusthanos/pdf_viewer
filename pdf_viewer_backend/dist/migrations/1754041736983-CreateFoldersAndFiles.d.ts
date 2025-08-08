import { MigrationInterface, QueryRunner } from "typeorm";
export declare class CreateFoldersAndFiles1754041736983 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
