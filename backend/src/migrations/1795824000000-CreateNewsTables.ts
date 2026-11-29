import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateNewsTables1795824000000 implements MigrationInterface {
  name = 'CreateNewsTables1795824000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE "news_category" AS ENUM (
        'Institucional',
        'Actividades',
        'Voluntariado',
        'Proyectos',
        'General'
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "news" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "title" character varying(200) NOT NULL,
        "subtitle" character varying(300),
        "body_html" text NOT NULL,
        "published_at" TIMESTAMP NOT NULL,
        "category" "news_category" NOT NULL,
        "image_key" character varying NOT NULL,
        "author_id" uuid,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_news" PRIMARY KEY ("id"),
        CONSTRAINT "FK_news_author" FOREIGN KEY ("author_id")
          REFERENCES "users" ("id") ON DELETE SET NULL ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(`
      CREATE INDEX "IDX_news_category_published_at"
        ON "news" ("category", "published_at")
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "news"`);
    await queryRunner.query(`DROP TYPE "news_category"`);
  }
}
