import { NextResponse } from 'next/server';
import { generateStudioPostProposal } from '@/lib/geminiService';

export const maxDuration = 30; // Autorise jusqu'à 30 secondes d'exécution

export async function GET() {
  const startTime = Date.now();

  try {
    // Cas de test réel : Vendre un site e-commerce avec Orange Money et MTN MoMo aux commerçants de Douala
    const sujetTest = "Lancement d'une boutique en ligne avec paiement Orange Money et MTN MoMo pour les commerçants de Douala";

    const proposal = await generateStudioPostProposal(sujetTest);

    const durationSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

    return NextResponse.json({
      success: true,
      temps_execution: `${durationSeconds} secondes`,
      modele_utilise: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      resultat_agents: proposal,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        erreur: error.message || "Erreur lors de la génération avec Gemini",
        conseil: "Vérifie que la clé GOOGLE_GENERATIVE_AI_API_KEY dans ton .env.local est correcte et active sur aistudio.google.com.",
      },
      { status: 500 }
    );
  }
}