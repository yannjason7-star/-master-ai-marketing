import React from 'react';
import { supabaseServer } from '@/lib/supabaseServer';
import { generateAndSaveStudioPost } from '@/lib/geminiService';
import { redirect } from 'next/navigation';
import { 
  Sparkles, 
  Send, 
  Clock, 
  CheckCircle2, 
  Eye, 
  Bot, 
  TrendingUp 
} from 'lucide-react';

export const instant = false;

export default async function OverviewPage() {
  // 1. Récupération des données réelles dans Supabase
  const { data: posts } = await supabaseServer.from('content_items').select('status, quality_score');
  const { data: settings } = await supabaseServer.from('app_settings').select('*').single();
  const { data: competitors } = await supabaseServer.from('competitors').select('id');
  const { data: agents } = await supabaseServer.from('agents').select('*');

  const pendingCount = posts?.filter((p) => p.status === 'PENDING_APPROVAL').length || 0;
  const publishedCount = posts?.filter((p) => p.status === 'PUBLISHED').length || 0;
  const competitorCount = competitors?.length || 0;
  const autonomyLevel = settings?.autonomy_level || 1;

  // 2. Action serveur pour lancer une génération d'agent en direct
  async function triggerNewPostAction(formData: FormData) {
    'use server';
    const topic = formData.get('topic') as string;
    const inspiration = formData.get('inspiration') as string;

    if (!topic || topic.trim().length === 0) return;

    await generateAndSaveStudioPost({
      topicRequest: topic,
      userInspiration: inspiration || undefined,
    });

    redirect('/dashboard/validations');
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Titre */}
      <div>
        <h1 className="text-2xl font-black text-white">Vue Globale du Studio</h1>
        <p className="text-sm text-slate-400 mt-1">
          Performances marketing, pilotage des 9 agents et génération à la demande.
        </p>
      </div>

      {/* 1. GRILLE DE MÉTRIQUES EN TEMPS RÉEL */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="bg-[#0A192F]/60 border border-slate-800 p-5 rounded-2xl">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">À Valider</span>
            <div className="p-2 bg-[#00F0FF]/10 text-[#00F0FF] rounded-lg">
              <Clock size={18} />
            </div>
          </div>
          <div className="text-3xl font-black text-white">{pendingCount}</div>
          <span className="text-xs text-[#00F0FF] font-medium mt-1 inline-block">Niveau 1 actif</span>
        </div>

        <div className="bg-[#0A192F]/60 border border-slate-800 p-5 rounded-2xl">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Publiés sur FB</span>
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="text-3xl font-black text-white">{publishedCount}</div>
          <span className="text-xs text-emerald-400 font-medium mt-1 inline-block">Diffusés en direct</span>
        </div>

        <div className="bg-[#0A192F]/60 border border-slate-800 p-5 rounded-2xl">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Veille Marché</span>
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
              <Eye size={18} />
            </div>
          </div>
          <div className="text-3xl font-black text-white">{competitorCount}</div>
          <span className="text-xs text-amber-400 font-medium mt-1 inline-block">Agences surveillées</span>
        </div>

        <div className="bg-[#0A192F]/60 border border-slate-800 p-5 rounded-2xl">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Autonomie</span>
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
              <TrendingUp size={18} />
            </div>
          </div>
          <div className="text-3xl font-black text-white">Niveau {autonomyLevel}</div>
          <span className="text-xs text-purple-400 font-medium mt-1 inline-block">Contrôlé par l'humain</span>
        </div>
      </div>

      {/* 2. BOÎTE DE GÉNÉRATION RAPIDE D'AGENTS */}
      <div className="bg-gradient-to-br from-[#0A192F] to-[#050B14] border border-[#D4AF37]/30 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="text-[#D4AF37]" size={20} />
          <h2 className="text-lg font-bold text-white">
            Donner une consigne de campagne aux agents
          </h2>
        </div>
        <p className="text-xs text-slate-400 mb-5 leading-relaxed">
          Tape un sujet ou un besoin commercial. Les 9 agents (Stratège, Rédacteur AIDA, Directeur Artistique, Qualité) vont concevoir la publication complète avec le visuel Or & Noir en moins de 4 secondes.
        </p>

        <form action={triggerNewPostAction} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Sujet de la publication *
            </label>
            <input
              type="text"
              name="topic"
              required
              placeholder="Ex: Création de plateformes web sécurisées et conformes RGPD pour les entrepreneurs de la diaspora en Europe"
              className="w-full bg-[#050B14] border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Inspiration ou directive stratégique (Optionnel)
            </label>
            <input
              type="text"
              name="inspiration"
              placeholder="Ex: Insister sur la livraison sous 3 semaines, les devis sur mesure et le support technique continu."
              className="w-full bg-[#050B14] border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c29d2b] text-[#050B14] font-black px-6 py-3 rounded-xl text-sm transition shadow-lg shadow-[#D4AF37]/20 cursor-pointer"
            >
              <Send size={16} />
              <span>Lancer la création par les agents</span>
            </button>
          </div>
        </form>
      </div>

      {/* 3. LISTE DES 9 AGENTS EN SERVICE */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Bot className="text-[#00F0FF]" size={20} />
          <span>Équipe Virtuelle de MASTER DIGITAL STUDIO (9 Agents)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(agents || []).map((agent) => (
            <div key={agent.id} className="bg-[#0A192F]/40 border border-slate-800 p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-white text-sm">{agent.name}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{agent.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}