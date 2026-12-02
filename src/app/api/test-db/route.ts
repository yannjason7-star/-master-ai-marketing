import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';

export async function GET() {
  try {
    // 1. On interroge la table de configuration globale
    const { data: settings, error: settingsError } = await supabaseServer
      .from('app_settings')
      .select('*')
      .single();

    if (settingsError) {
      return NextResponse.json(
        {
          success: false,
          error: "Impossible de lire la table app_settings",
          details: settingsError.message,
        },
        { status: 500 }
      );
    }

    // 2. On compte le nombre d'agents initialisés
    const { data: agents, error: agentsError } = await supabaseServer
      .from('agents')
      .select('id, name');

    if (agentsError) {
      return NextResponse.json(
        {
          success: false,
          error: "Impossible de lire la table agents",
          details: agentsError.message,
        },
        { status: 500 }
      );
    }

    // 3. Tout fonctionne parfaitement
    return NextResponse.json({
      success: true,
      message: "Connexion Supabase réussie à 100 % !",
      configuration: {
        autonomy_level: settings.autonomy_level,
        kill_switch: settings.is_kill_switch_active,
        timezone: settings.active_timezone,
      },
      agents_actifs: agents.length,
      liste_agents: agents.map((a) => a.name),
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: "Erreur serveur inattendue",
        details: err.message,
      },
      { status: 500 }
    );
  }
}