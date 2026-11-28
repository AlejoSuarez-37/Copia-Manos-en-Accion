import { hasNewsBodyContent, sanitizeNewsBody } from './news-body.js';

describe('sanitización del cuerpo de noticias', () => {
  it('conserva el formato permitido y elimina scripts y atributos de evento', () => {
    const result = sanitizeNewsBody(
      '<h2>Título</h2><p>Hola <strong>mundo</strong><script>alert(1)</script></p><p onclick="x()">Fin</p>',
    );

    expect(result).toContain('<h2>Título</h2>');
    expect(result).toContain('<strong>mundo</strong>');
    expect(result).not.toContain('script');
    expect(result).not.toContain('onclick');
  });

  it('descarta imágenes embebidas y hrefs con esquemas no permitidos', () => {
    const result = sanitizeNewsBody(
      '<p><img src="x" onerror="alert(1)"></p><a href="javascript:alert(1)">link</a>',
    );

    expect(result).not.toContain('<img');
    expect(result).toMatch(/<a[^>]*>link<\/a>/);
    expect(result).not.toContain('javascript:');
    expect(result).toContain('rel="noopener noreferrer"');
  });

  it('permite enlaces http/https con target seguro', () => {
    const result = sanitizeNewsBody('<a href="https://example.org">Sitio</a>');

    expect(result).toContain('href="https://example.org"');
    expect(result).toContain('target="_blank"');
    expect(result).toContain('rel="noopener noreferrer"');
  });

  it('detecta que un cuerpo solo con scripts o etiquetas vacías no tiene contenido', () => {
    expect(hasNewsBodyContent('<script>alert(1)</script>')).toBe(false);
    expect(hasNewsBodyContent('<p>&nbsp;</p><p></p>')).toBe(false);
    expect(hasNewsBodyContent('<p>Noticia</p>')).toBe(true);
  });
});
