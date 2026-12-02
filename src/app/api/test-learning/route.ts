import { NextResponse } from 'next/server';
import { recordAndAnalyzeCorrection, applyImprovementToMemory } from '@/lib/selfImprovementService';

export const maxDuration = 30;

export async function GET() {
  const startTime = Date.now();

  try {
    // 1. Simulation d'une correction humaine concrète sur un texte de Content AI
    const testCorrection = await recordAndAnalyzeCorrection({
      originalText: "Nous développons vos applications web avec des architectures scalables de microservices et des pipelines CI/CD haute vélocité.",
      correctedText: "Nous concevons votre plateforme sur mesure, rapide, sécurisée et pensée pour vous apporter de vraies demandes de devis au quotidien.",
      userComment: "Arrêtez avec ce jargon de développeur (microservices, CI/CD). Nos clients sont des entrepreneurs de la diaspora : parlez de sécurité, de rapidité et de rentabilité commerciale !",
    });

    // 2. On applique immédiatement la règle trouvée dans la mémoire de l'agent
    const memoryCreated = await applyImprovementToMemory(testCorrection.proposalId);

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);

    return NextResponse.json({
      success: true,
      temps_execution: `${duration}s`,
      diagnostic_de_l_agent: testCorrection.analysis,
      nouvelle_regle_enregistree_en_memoire: {
        memory_id: memoryCreated.id,
        statut: "ACTIVE (L'agent appliquera cette consigne dès le prochain post !)",
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}