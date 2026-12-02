import { groq } from '@ai-sdk/groq';
import { generateObject } from 'ai';
import { FullPostProposalSchema, type FullPostProposal } from './schemas';
import { getAgentMemoryContext } from './memoryService';
import { supabaseServer } from './supabaseServer';
import { getAiBackgroundImageUrl, buildCompositeImageUrl } from './imageService';

// Le modèle ultra-rapide validé sur ton compte Groq
const selectedModel = 'openai/gpt-oss-20b';

export interface GenerationOptions {
  topicRequest: string;
  userInspiration?: string;
}

// 1. Génération de contenu seule (pour tests rapides)
export async function generateStudioPostProposal(
  topicRequest: string,
  userInspiration?: string
): Promise<FullPostProposal> {
  const strategistMemory = await getAgentMemoryContext('STRATEGIST');
  const contentMemory = await getAgentMemoryContext('CONTENT');

  const systemPrompt = `
Tu es l'équipe d'experts virtuels de MASTER DIGITAL STUDIO.

MÉMOIRE COMMUNE DU STUDIO :
${strategistMemory.sharedMemories.join('\n')}

DIRECTIVES DE RÉDACTION (CONTENT AI) :
${contentMemory.specializedMemories.join('\n')}

DIRECTIVES STRATÉGIQUES :
${strategistMemory.specializedMemories.join('\n')}

INSPIRATION OU BENCHMARK FOURNI :
${userInspiration || "Se baser sur les standards mondiaux du web engineering."}

RÈGLE ABSOLUE SUR LES PRIX :
Ne JAMAIS inventer de prix chiffrés. Mentionner exclusivement que les projets sont réalisés "Sur devis personnalisé après étude technique".
`;

  const result = await generateObject({
    model: groq(selectedModel),
    schema: FullPostProposalSchema,
    system: systemPrompt,
    prompt: `Conçois une proposition complète pour MASTER DIGITAL STUDIO sur ce sujet : "${topicRequest}"`,
  });

  return result.object;
}

// 2. Génération complète avec Visuel de marque ET Sauvegarde dans Supabase
export async function generateAndSaveStudioPost(
  options: GenerationOptions
): Promise<{ proposal: FullPostProposal; contentItemId: string; imageUrl: string }> {
  // A. Génération des textes et briefs par les agents
  const proposal = await generateStudioPostProposal(
    options.topicRequest,
    options.userInspiration
  );

  // B. Génération automatique du visuel de marque (Phase 4)
  const bgUrl = getAiBackgroundImageUrl(proposal.creative.image_prompt_en);
  const finalImageUrl = buildCompositeImageUrl({
    title: proposal.creative.overlay_title,
    subtitle: proposal.creative.overlay_subtitle,
    bgUrl: bgUrl,
  });

  // C. Sauvegarde complète dans la table content_items de Supabase
  const { data: savedItem, error: saveError } = await supabaseServer
    .from('content_items')
    .insert({
      theme: proposal.strategy.theme,
      target_audience: proposal.strategy.target_audience,
      post_hook: proposal.copywriting.post_hook,
      post_body: proposal.copywriting.post_body,
      call_to_action: proposal.copywriting.call_to_action,
      hashtags: proposal.copywriting.hashtags,
      image_prompt: proposal.creative.image_prompt_en,
      image_url: finalImageUrl, // Lien du visuel composite stocké en base
      overlay_text: `${proposal.creative.overlay_title} - ${proposal.creative.overlay_subtitle}`,
      quality_score: proposal.quality.quality_score,
      quality_feedback: proposal.quality.critique,
      status: 'PENDING_APPROVAL', // Niveau 1 : en attente de ta validation
    })
    .select('id')
    .single();

  if (saveError) {
    console.error("Erreur d'enregistrement dans Supabase :", saveError);
    throw new Error(`Échec de la sauvegarde en base : ${saveError.message}`);
  }

  return {
    proposal,
    contentItemId: savedItem.id,
    imageUrl: finalImageUrl,
  };
}