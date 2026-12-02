import { NextResponse } from 'next/server';
import { generateAndSaveStudioPost } from '@/lib/geminiService';

export const maxDuration = 30;

export async function GET() {
  const startTime = Date.now();

  try {
    const resultat = await generateAndSaveStudioPost({
      topicRequest: "Développement d'application web sur mesure pour les entrepreneurs de la diaspora",
      userInspiration: "S'inspirer de l'approche des meilleures agences tech européennes : valoriser la robustesse de l'architecture, la conformité RGPD/sécurité et l'accompagnement sur mesure.",
    });

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);

    return NextResponse.json({
      success: true,
      temps_execution: `${duration}s`,
      content_item_id_enregistre: resultat.contentItemId,
      statut: "PENDING_APPROVAL (Sauvegardé avec succès en base !)",
      resultat: resultat.proposal,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}