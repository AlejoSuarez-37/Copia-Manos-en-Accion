import { Body, Controller, Post } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Test } from '@nestjs/testing';
import { createNewsSchema } from './news.schemas.js';

@Controller('swagger-smoke')
class SwaggerSmokeController {
  @Post()
  create(@Body({ schema: createNewsSchema }) body: unknown) {
    return body;
  }
}

describe('Swagger (smoke)', () => {
  it('convierte los esquemas Zod de noticias a OpenAPI', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [SwaggerSmokeController],
    }).compile();
    const app = moduleRef.createNestApplication();
    await app.init();

    try {
      const document = SwaggerModule.createDocument(
        app,
        new DocumentBuilder().build(),
      );

      expect(
        document.paths?.['/swagger-smoke']?.post?.requestBody,
      ).toBeDefined();
    } finally {
      await app.close();
    }
  });
});
