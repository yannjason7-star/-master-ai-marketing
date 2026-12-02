import { groq } from '@ai-sdk/groq';
import { generateObject } from 'ai';
import { z } from 'zod';
import { supabaseServer } from './supabaseServer';

const selectedModel = 'openai/gpt-oss-20b';

// 1. Schéma de la proposition d'amélioration
export const ImprovementProposalSchema = z.object({
  target_agent: z.enum(['CONTENT', 'STRATEGIST', 'CREATIVE']),
  error_category: z.string().describe("Catégorie de l'erreur (ex: Jargon technique, Ton inadapté, Accroche faible)"),
  root_cause: z.string().describe("Explication précise de pourquoi l'IA initiale a mal fait"),
  proposed_guideline: z.string().describe("La règle impérative à mémoriser pour ne plus refaire l'erreur"),
  example_good: z.string().describe("Ce qu'il faut écrire à l'avenir"),
  example_bad: z.string().describe("Ce qu'il faut bannir définitivement"),
});

// 2. Fonction qui analyse le différentiel entre ta version et la version IA
export async function recordAndAnalyzeCorrection(params: {
  contentItemId?: string;
  originalText: string;
  correctedText: string;
  userComment?: string;
}) {
  // A. Sauvegarde de la correction humaine dans Supabase
  const { data: correctionRecord, error: corrError } = await supabaseServer
    .from('human_corrections')
    .insert({
      content_item_id: params.contentItemId || null,
      original_text: params.originalText,
      corrected_text: params.correctedText,
      user_comment: params.userComment || "Correction de style / clarté",
      status: 'PENDING_ANALYSIS',
    })
    .select('id')
    .single();

  if (corrError) {
    throw new Error(`Échec enregistrement correction : ${corrError.message}`);
  }

  // B. Raisonnement de l'agent SELF-IMPROVEMENT AI
  const systemPrompt = `
Tu es SELF-IMPROVEMENT AI, l'agent garant de la qualité et de l'amélioration continue de MASTER DIGITAL STUDIO.

MISSION :
Tu observes ce qu'un rédacteur IA a produit et comment l'administrateur humain l'a corrigé.
Ton but : comprendre la volonté de l'humain et formuler UNE RÈGLE ÉDITORIALE PRÉCISE pour que l'agent ne refasse plus jamais la même erreur.
`;

  const userPrompt = `
VERSION INITIALE DE L'IA :
"${params.originalText}"

VERSION CORRIGÉE PAR L'ADMINISTRATEUR :
"${params.correctedText}"

COMMENTAIRE DE L'ADMINISTRATEUR :
"${params.userComment || "Aucun commentaire spécifique."}"

Analyse l'écart et formule la règle à retenir.
`;

  const { object: proposal } = await generateObject({
    model: groq(selectedModel),
    schema: ImprovementProposalSchema,
    system: systemPrompt,
    prompt: userPrompt,
  });

  // C. Sauvegarde de la proposition dans improvement_proposals
  const { data: savedProposal, error: propError } = await supabaseServer
    .from('improvement_proposals')
    .insert({
      correction_id: correctionRecord.id,
      target_agent_id: proposal.target_agent,
      proposed_guideline: `${proposal.proposed_guideline} (Exemple à suivre : "${proposal.example_good}" | À bannir : "${proposal.example_bad}")`,
      status: 'PENDING_APPROVAL',
    })
    .select('id')
    .single();

  if (propError) {
    throw new Error(`Échec enregistrement proposition : ${propError.message}`);
  }

  // D. On marque la correction comme traitée
  await supabaseServer
    .from('human_corrections')
    .update({ status: 'PROCESSED' })
    .eq('id', correctionRecord.id);

  return {
    correctionId: correctionRecord.id,
    proposalId: savedProposal.id,
    analysis: proposal,
  };
}

// 3. Fonction pour appliquer définitivement la règle dans la mémoire active de l'agent
export async function applyImprovementToMemory(proposalId: string) {
  // On récupère la proposition
  const { data: prop, error: fetchErr } = await supabaseServer
    .from('improvement_proposals')
    .select('*')
    .eq('id', proposalId)
    .single();

  if (fetchErr || !prop) {
    throw new Error("Proposition introuvable");
  }

  // On injecte la nouvelle consigne dans la table memories !
  const { data: newMemory, error: memErr } = await supabaseServer
    .from('memories')
    .insert({
      agent_id: prop.target_agent_id,
      category: 'RULE',
      title: `Règle d'apprentissage #${proposalId.slice(0, 8)}`,
      content: prop.proposed_guideline,
      status: 'ACTIVE',
      created_by_user: true, // Priorité absolue
    })
    .select('id')
    .single();

  if (memErr) {
    throw new Error(`Impossible d'injecter en mémoire : ${memErr.message}`);
  }

  // On marque la proposition comme appliquée
  await supabaseServer
    .from('improvement_proposals')
    .update({
      status: 'APPLIED',
      applied_at: new Date().toISOString(),
    })
    .eq('id', proposalId);

  return newMemory;
}