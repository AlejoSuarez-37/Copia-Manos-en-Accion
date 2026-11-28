import {
  createNewsSchema,
  listNewsQuerySchema,
  updateNewsSchema,
} from './news.schemas.js';

describe('esquemas de noticias', () => {
  const validInput = {
    title: '  Nueva noticia  ',
    bodyHtml: '<p>Cuerpo</p>',
    publishedAt: '2026-11-28T10:00:00.000Z',
    category: 'Institucional',
  };

  it('parsea una noticia válida y coerciona la fecha', () => {
    const parsed = createNewsSchema.parse(validInput);

    expect(parsed.title).toBe('Nueva noticia');
    expect(parsed.publishedAt).toBeInstanceOf(Date);
    expect(parsed.publishedAt.toISOString()).toBe(validInput.publishedAt);
    expect(parsed.subtitle).toBeUndefined();
  });

  it('rechaza campos obligatorios vacíos, categoría inválida y fecha inválida', () => {
    expect(
      createNewsSchema.safeParse({ ...validInput, title: '' }).success,
    ).toBe(false);
    expect(
      createNewsSchema.safeParse({ ...validInput, bodyHtml: '' }).success,
    ).toBe(false);
    expect(
      createNewsSchema.safeParse({ ...validInput, category: 'otra' }).success,
    ).toBe(false);
    expect(
      createNewsSchema.safeParse({ ...validInput, publishedAt: 'no-fecha' })
        .success,
    ).toBe(false);
    expect(
      createNewsSchema.safeParse({
        bodyHtml: validInput.bodyHtml,
        publishedAt: validInput.publishedAt,
        category: validInput.category,
      }).success,
    ).toBe(false);
  });

  it('convierte el subtítulo vacío en null y exige al menos un campo al editar', () => {
    expect(
      createNewsSchema.parse({ ...validInput, subtitle: '  ' }).subtitle,
    ).toBeNull();
    expect(updateNewsSchema.safeParse({}).success).toBe(false);

    const parsed = updateNewsSchema.parse({
      subtitle: '',
      category: 'Proyectos',
    });
    expect(parsed.subtitle).toBeNull();
    expect(parsed.category).toBe('Proyectos');
  });

  it('valida el filtro por categoría del listado', () => {
    expect(listNewsQuerySchema.parse({ category: 'Actividades' })).toEqual({
      category: 'Actividades',
    });
    expect(listNewsQuerySchema.parse({})).toEqual({});
    expect(
      listNewsQuerySchema.safeParse({ category: 'invalida' }).success,
    ).toBe(false);
  });
});
