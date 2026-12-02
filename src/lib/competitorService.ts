import { groq } from '@ai-sdk/groq';
import { generateObject } from 'ai';
import { z } from 'zod';
import { scrapePublicPage } from './scrapingService';
import { supabaseServer } from './supabaseServer';

const selectedModel = 'openai/gpt-oss-20b';

// Schéma strict de sortie pour COMPETITOR INTELLIGENCE AI
export const CompetitorAnalysisSchema = z.object({
  competitor_name: z.string(),
  observed_facts: z.array(z.string()).describe("2 à 4 faits incontestables observés sur le site"),
  market_trend: z.string().describe("La tendance de marché illustrée par ces données"),
  opportunity_for_master_digital: z.string().describe("L'opportunité concrète pour MASTER DIGITAL STUDIO pour se démarquer"),
  suggested_action: z.string().describe("Recommandation d'action marketing immédiate"),
});

export async function analyzeCompetitorUrl(competitorId: string, url: string) {
  // 1. Collecte rapide du texte public
  const pageData = await scrapePublicPage(url);

  const systemPrompt = `
Tu es COMPETITOR INTELLIGENCE AI, l'agent de veille stratégique de MASTER DIGITAL STUDIO.

RÈGLE D'OR :
Sépare formellement les FAITS RÉELS OBSERVÉS de tes déductions. Ne jamais inventer d'offres ou de chiffres absents du texte.
Ton but : Identifier comment MASTER DIGITAL STUDIO (spécialisé en solutions web/mobiles robustes, e-commerce, SEO, facturation sur devis pour la diaspora et l'international) peut exploiter ce positionnement concurrentiel pour briller.
`;

  const userPrompt = `
Voici les données textuelles collectées publiquement sur cette page (${url}) :
TITRE : ${pageData.title}
DESCRIPTION : ${pageData.description}
TITRES CLÉS : ${pageData.headings.join(' | ')}
EXTRAIT DU CONTENU :
${pageData.cleanTextContent}

Analyse ces données et produis un rapport structuré.
`;

  // 2. Analyse rapide par Groq
  const { object: analysis } = await generateObject({
    model: groq(selectedModel),
    schema: CompetitorAnalysisSchema,
    system: systemPrompt,
    prompt: userPrompt,
  });

  // 3. Sauvegarde dans la table competitor_observations de Supabase
  const { data: savedObservation, error: dbError } = await supabaseServer
    .from('competitor_observations')
    .insert({
      competitor_id: competitorId,
      source_url: url,
      raw_title: pageData.title,
      raw_content: pageData.cleanTextContent.slice(0, 1000),
      ai_summary: `${analysis.market_trend} — Faits : ${analysis.observed_facts.join('; ')}`,
      market_opportunity: `${analysis.opportunity_for_master_digital} (Action suggérée : ${analysis.suggested_action})`,
    })
    .select('id')
    .single();

  if (dbError) {
    console.error("Erreur enregistrement veille dans Supabase :", dbError);
    throw new Error(`Échec enregistrement observation : ${dbError.message}`);
  }

  // 4. Mise à jour de la date de dernière veille sur le concurrent
  await supabaseServer
    .from('competitors')
    .update({ last_scraped_at: new Date().toISOString() })
    .eq('id', competitorId);

  return {
    analysis,
    observationId: savedObservation.id,
  };
}