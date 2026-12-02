import { supabaseServer } from './supabaseServer';

export interface MemoryContext {
  sharedMemories: string[];
  specializedMemories: string[];
}

// Récupère toutes les mémoires actives pour un agent donné
export async function getAgentMemoryContext(agentId: string): Promise<MemoryContext> {
  // 1. Récupérer la mémoire commune (agent_id IS NULL)
  const { data: shared, error: sharedError } = await supabaseServer
    .from('memories')
    .select('title, content')
    .is('agent_id', null)
    .eq('status', 'ACTIVE');

  if (sharedError) {
    console.error("Erreur lecture mémoire commune :", sharedError);
  }

  // 2. Récupérer la mémoire spécialisée de l'agent
  const { data: specialized, error: specError } = await supabaseServer
    .from('memories')
    .select('title, content')
    .eq('agent_id', agentId)
    .eq('status', 'ACTIVE');

  if (specError) {
    console.error(`Erreur lecture mémoire agent ${agentId} :`, specError);
  }

  return {
    sharedMemories: (shared || []).map((m) => `${m.title}: ${m.content}`),
    specializedMemories: (specialized || []).map((m) => `${m.title}: ${m.content}`),
  };
}

// Permet d'ajouter une idée ou un benchmark concurrent directement en mémoire stratégique
export async function addInspirationMemory(title: string, ideaOrCompetitorObservation: string) {
  const { data, error } = await supabaseServer.from('memories').insert({
    agent_id: 'STRATEGIST',
    category: 'INSPIRATION',
    title,
    content: ideaOrCompetitorObservation,
    status: 'ACTIVE',
    created_by_user: true,
  });

  if (error) {
    throw new Error(`Impossible de sauvegarder l'inspiration : ${error.message}`);
  }

  return data;
}