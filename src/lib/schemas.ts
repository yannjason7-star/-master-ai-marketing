import { z } from 'zod';

// 1. Schéma du livrable de STRATEGIST AI (Angle et cible marketing)
export const StrategyOutputSchema = z.object({
  theme: z.string().describe("Le thème central ou l'offre mise en avant"),
  target_audience: z.string().describe("La cible exacte au Cameroun ou à l'international"),
  pain_point: z.string().describe("Le problème urgent ressenti par le client"),
  value_proposition: z.string().describe("La solution concrète apportée par MASTER DIGITAL STUDIO"),
  editorial_angle: z.enum(['Étude de cas', 'Conseil technique', 'Démystification', 'Offre directe']),
});

// 2. Schéma du livrable de CONTENT AI (Rédaction selon la méthode AIDA)
export const CopywritingOutputSchema = z.object({
  post_hook: z.string().describe("Accroche percutante de 1 à 2 phrases pour briser le scroll"),
  post_body: z.string().describe("Corps du texte aéré avec explications claires et puces"),
  call_to_action: z.string().describe("Appel à l'action précis (ex: contact WhatsApp, devis en ligne)"),
  hashtags: z.array(z.string()).describe("5 hashtags ciblés pour le secteur et la localisation"),
});

// 3. Schéma du livrable de CREATIVE AI (Direction artistique du visuel)
export const CreativeOutputSchema = z.object({
  image_prompt_en: z.string().describe("Prompt détaillé en anglais pour le générateur d'image"),
  overlay_title: z.string().describe("Titre court (4 à 6 mots) à superposer sur l'image"),
  overlay_subtitle: z.string().describe("Sous-titre court précisant le bénéfice client"),
});

// 4. Schéma du livrable de SEO & QUALITY AI (Audit et contrôle qualité)
export const QualityAuditSchema = z.object({
  quality_score: z.number().min(0).max(10).describe("Note de qualité globale sur 10"),
  is_compliant: z.boolean().describe("Vrai si le contenu respecte les standards du studio"),
  critique: z.string().describe("Remarque constructive sur les points forts ou à améliorer"),
});

// 5. Schéma complet combiné d'une proposition de publication
export const FullPostProposalSchema = z.object({
  strategy: StrategyOutputSchema,
  copywriting: CopywritingOutputSchema,
  creative: CreativeOutputSchema,
  quality: QualityAuditSchema,
});

export type FullPostProposal = z.infer<typeof FullPostProposalSchema>;