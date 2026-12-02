import * as cheerio from 'cheerio';

export interface ScrapedPageData {
  title: string;
  description: string;
  headings: string[];
  cleanTextContent: string;
}

export async function scrapePublicPage(url: string): Promise<ScrapedPageData> {
  try {
    // 1. Téléchargement rapide avec User-Agent propre
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml',
      },
      next: { revalidate: 3600 }, // Mise en cache pour économiser la bande passante
      signal: AbortSignal.timeout(8000), // Coupe-circuit de 8s si le site concurrent est trop lent
    });

    if (!response.ok) {
      throw new Error(`Impossible d'accéder à l'URL ${url} (Statut: ${response.status})`);
    }

    const html = await response.text();

    // 2. Analyse légère avec Cheerio (en mémoire, ultra-rapide)
    const $ = cheerio.load(html);

    // Suppression des éléments parasites (scripts, styles, menus de navigation)
    $('script, style, noscript, iframe, svg, nav, footer').remove();

    const title = $('title').text().trim() || $('meta[property="og:title"]').attr('content') || '';
    const description = $('meta[name="description"]').attr('content') || $('meta[property="og:description"]').attr('content') || '';

    // Extraction des titres clés (h1, h2, h3)
    const headings: string[] = [];
    $('h1, h2, h3').each((_, el) => {
      const text = $(el).text().trim();
      if (text.length > 5 && text.length < 150) {
        headings.push(text);
      }
    });

    // Extraction du texte des paragraphes principaux
    const paragraphs: string[] = [];
    $('p').each((_, el) => {
      const text = $(el).text().trim();
      if (text.length > 25) {
        paragraphs.push(text);
      }
    });

    // On garde un extrait pertinent (maximum 2 500 caractères) pour ne pas surcharger l'IA
    const cleanTextContent = paragraphs.slice(0, 15).join('\n\n').slice(0, 2500);

    return {
      title,
      description,
      headings: headings.slice(0, 10),
      cleanTextContent,
    };
  } catch (error: any) {
    console.error(`Erreur scraping sur ${url} :`, error.message);
    throw new Error(`Échec de la collecte sur ${url} : ${error.message}`);
  }
}