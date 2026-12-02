import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';
import { analyzeCompetitorUrl } from '@/lib/competitorService';

export const maxDuration = 30;

export async function GET() {
  const startTime = Date.now();

  try {
    // 1. On récupère le premier concurrent enregistré dans la table competitors
    const { data: competitor, error: compError } = await supabaseServer
      .from('competitors')
      .select('*')
      .limit(1)
      .single();

    if (compError || !competitor) {
      return NextResponse.json(
        { success: false, error: "Aucun concurrent trouvé dans la table competitors de Supabase." },
        { status: 400 }
      );
    }

    // 2. On lance l'analyse de veille complète
    const result = await analyzeCompetitorUrl(competitor.id, competitor.website_url);

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);

    return NextResponse.json({
      success: true,
      temps_execution: `${duration}s`,
      concurrent_analyse: competitor.name,
      url: competitor.website_url,
      observation_id_enregistre: result.observationId,
      rapport_intelligence: result.analysis,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}