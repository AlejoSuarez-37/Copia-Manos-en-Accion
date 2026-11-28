import type { StorageService } from '../storage/storage.service.js';
import type { News } from './entities/news.entity.js';
import { toPublicNews } from './news.mapper.js';

describe('mapper de noticias', () => {
  const buildNews = (author?: { id: string }): News =>
    ({
      id: 'noticia-1',
      title: 'Título',
      subtitle: undefined,
      bodyHtml: '<p>Cuerpo</p>',
      publishedAt: new Date('2026-11-28T10:00:00.000Z'),
      category: 'general',
      author,
      imageKey: 'news/portada',
    }) as unknown as News;

  it('expone la URL de la imagen y no la clave, y normaliza la fecha', () => {
    const getUrl = vi.fn(() => 'https://cdn.test/news/portada.png');
    const storage = { getUrl } as unknown as StorageService;

    const result = toPublicNews(buildNews({ id: 'autor-1' }), storage);

    expect(result).toEqual({
      id: 'noticia-1',
      title: 'Título',
      subtitle: null,
      bodyHtml: '<p>Cuerpo</p>',
      publishedAt: '2026-11-28T10:00:00.000Z',
      category: 'general',
      authorId: 'autor-1',
      imageUrl: 'https://cdn.test/news/portada.png',
    });
    expect(getUrl).toHaveBeenCalledWith(
      'news/portada',
      expect.objectContaining({ folder: 'news' }),
    );
    expect(result).not.toHaveProperty('imageKey');
  });

  it('devuelve authorId null cuando la relación no está cargada', () => {
    const storage = {
      getUrl: () => 'https://cdn.test/news/portada.png',
    } as unknown as StorageService;

    expect(toPublicNews(buildNews(), storage).authorId).toBeNull();
  });
});
