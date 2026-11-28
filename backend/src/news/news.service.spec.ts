import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { NEWS_IMAGE_RULE } from '../storage/image-rules.js';
import type { StorageService } from '../storage/storage.service.js';
import type { User } from '../users/entities/user.entity.js';
import { News } from './entities/news.entity.js';
import { NewsService } from './news.service.js';

const idNoticia = '11111111-1111-1111-1111-111111111111';
const PNG = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
]);

const imagen = () =>
  ({
    buffer: PNG,
    size: PNG.length,
    originalname: 'noticia.png',
  }) as unknown as Express.Multer.File;

const crear = () => ({
  title: 'Título',
  subtitle: undefined,
  bodyHtml: '<p>Cuerpo</p>',
  category: 'General' as const,
});

const noticia = (overrides: Partial<News> = {}): News =>
  ({
    id: idNoticia,
    title: 'Título',
    subtitle: null,
    bodyHtml: '<p>Cuerpo</p>',
    publishedAt: new Date('2026-11-28T10:00:00.000Z'),
    category: 'General',
    author: { id: 'autor-1' } as unknown as User,
    imageKey: 'news/anterior.png',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  }) as unknown as News;

describe('NewsService', () => {
  let newsRepo: {
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    find: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
  let storage: {
    uploadImage: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
    deleteRequired: ReturnType<typeof vi.fn>;
    getUrl: ReturnType<typeof vi.fn>;
  };
  let service: NewsService;

  beforeEach(() => {
    newsRepo = {
      create: vi.fn((input) => input),
      save: vi.fn(async (input) => input),
      find: vi.fn().mockResolvedValue([]),
      findOne: vi.fn().mockResolvedValue(null),
      delete: vi.fn().mockResolvedValue({ affected: 1 }),
    };
    storage = {
      uploadImage: vi
        .fn()
        .mockResolvedValue({ key: 'news/nueva.png', url: 'https://cdn/nueva' }),
      delete: vi.fn().mockResolvedValue(undefined),
      deleteRequired: vi.fn().mockResolvedValue(undefined),
      getUrl: vi.fn((key: string) => `https://cdn/${key}`),
    };
    service = new NewsService(
      newsRepo as unknown as Repository<News>,
      storage as unknown as StorageService,
    );
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('sanitiza el cuerpo, sube la imagen y guarda solo la clave y el autor', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-28T10:00:00.000Z'));

    const result = await service.create(
      { ...crear(), bodyHtml: '<p>Hola<script>alert(1)</script></p>' },
      imagen(),
      'autor-1',
    );

    expect(storage.uploadImage).toHaveBeenCalledWith(
      expect.anything(),
      NEWS_IMAGE_RULE,
    );
    expect(newsRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Título',
        bodyHtml: '<p>Hola</p>',
        imageKey: 'news/nueva.png',
        author: { id: 'autor-1' },
      }),
    );
    expect(result).toMatchObject({
      bodyHtml: '<p>Hola</p>',
      imageUrl: 'https://cdn/news/nueva.png',
      authorId: 'autor-1',
      publishedAt: '2026-11-28T10:00:00.000Z',
    });
    expect(result).not.toHaveProperty('imageKey');
  });

  it('previsualiza normalizando el contenido sin persistir ni subir imágenes', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-28T10:00:00.000Z'));

    const result = service.preview({
      ...crear(),
      subtitle: '  ',
      bodyHtml: '<p>Hola<script>alert(1)</script></p>',
    });

    expect(result).toEqual({
      title: 'Título',
      subtitle: null,
      bodyHtml: '<p>Hola</p>',
      publishedAt: '2026-11-28T10:00:00.000Z',
      category: 'General',
    });
    expect(storage.uploadImage).not.toHaveBeenCalled();
    expect(newsRepo.save).not.toHaveBeenCalled();
  });

  it('rechaza un cuerpo que queda vacío después de sanitizar sin subir imagen', async () => {
    await expect(
      service.create(
        { ...crear(), bodyHtml: '<script>alert(1)</script>' },
        imagen(),
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(storage.uploadImage).not.toHaveBeenCalled();
  });

  it('rechaza el alta sin imagen y no persiste', async () => {
    storage.uploadImage.mockRejectedValueOnce(
      new BadRequestException('Debe adjuntar la imagen'),
    );

    await expect(service.create(crear())).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(newsRepo.save).not.toHaveBeenCalled();
  });

  it('borra la imagen subida si falla el guardado', async () => {
    newsRepo.save.mockRejectedValueOnce(new Error('BD caída'));

    await expect(service.create(crear(), imagen())).rejects.toThrow('BD caída');
    expect(storage.delete).toHaveBeenCalledWith('news/nueva.png');
  });

  it('lista filtrando por categoría y ordenado por fecha de publicación', async () => {
    newsRepo.find.mockResolvedValueOnce([
      noticia({ category: 'Proyectos', imageKey: 'news/proyecto.png' }),
    ]);

    const result = await service.findAll('Proyectos');

    expect(newsRepo.find).toHaveBeenCalledWith({
      where: { category: 'Proyectos' },
      relations: { author: true },
      order: { publishedAt: 'DESC' },
    });
    expect(result[0]).toMatchObject({
      category: 'Proyectos',
      imageUrl: 'https://cdn/news/proyecto.png',
    });
  });

  it('lista sin filtro cuando no se indica categoría', async () => {
    await service.findAll();

    expect(newsRepo.find).toHaveBeenCalledWith({
      relations: { author: true },
      order: { publishedAt: 'DESC' },
    });
  });

  it('lanza 404 al buscar una noticia inexistente', async () => {
    newsRepo.findOne.mockResolvedValueOnce(null);

    await expect(service.findOne(idNoticia)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('actualiza campos sin tocar la imagen cuando no viene archivo', async () => {
    newsRepo.findOne.mockResolvedValueOnce(noticia());

    await service.update(idNoticia, {
      title: 'Nuevo título',
      subtitle: '',
      category: 'Proyectos',
    });

    expect(storage.uploadImage).not.toHaveBeenCalled();
    expect(storage.delete).not.toHaveBeenCalled();
    expect(newsRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Nuevo título',
        subtitle: null,
        category: 'Proyectos',
        imageKey: 'news/anterior.png',
        publishedAt: new Date('2026-11-28T10:00:00.000Z'),
      }),
    );
  });

  it('reemplaza la imagen y purga la anterior solo después de guardar', async () => {
    newsRepo.findOne.mockResolvedValueOnce(noticia());

    await service.update(idNoticia, { title: 'Cambio' }, imagen());

    expect(newsRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({ imageKey: 'news/nueva.png', title: 'Cambio' }),
    );
    expect(storage.delete).toHaveBeenCalledWith('news/anterior.png');
    expect(storage.deleteRequired).not.toHaveBeenCalled();
  });

  it('si falla el guardado al editar, descarta la imagen nueva y conserva la anterior', async () => {
    newsRepo.findOne.mockResolvedValueOnce(noticia());
    newsRepo.save.mockRejectedValueOnce(new Error('BD caída'));

    await expect(
      service.update(idNoticia, { title: 'Cambio' }, imagen()),
    ).rejects.toThrow('BD caída');
    expect(storage.delete).toHaveBeenCalledWith('news/nueva.png');
    expect(storage.delete).not.toHaveBeenCalledWith('news/anterior.png');
  });

  it('purga la imagen antes de eliminar la noticia', async () => {
    newsRepo.findOne.mockResolvedValueOnce(noticia());

    await service.remove(idNoticia);

    expect(storage.deleteRequired).toHaveBeenCalledWith('news/anterior.png');
    expect(newsRepo.delete).toHaveBeenCalledWith({ id: idNoticia });
  });

  it('no borra la fila si falla la purga en Cloudinary', async () => {
    newsRepo.findOne.mockResolvedValueOnce(noticia());
    storage.deleteRequired.mockRejectedValueOnce(new Error('Cloudinary caído'));

    await expect(service.remove(idNoticia)).rejects.toThrow('Cloudinary caído');
    expect(newsRepo.delete).not.toHaveBeenCalled();
  });
});
