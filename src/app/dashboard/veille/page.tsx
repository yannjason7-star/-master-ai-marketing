import React from 'react';
import { supabaseServer } from '@/lib/supabaseServer';
import { revalidatePath } from 'next/cache';
import { Search, Plus, Globe, ShieldCheck, Zap } from 'lucide-react';

export const instant = false;

export default async function CompetitorIntelligencePage() {
  // 1. Récupération des concurrents et des observations
  const { data: competitors } = await supabaseServer.from('competitors').select('*').order('created_at', { ascending: false });
  const { data: observations } = await supabaseServer.from('competitor_observations').select('*, competitors(name)').order('observed_at', { ascending: false }).limit(10);

  // 2. Action serveur pour ajouter un nouveau concurrent à surveiller
  async function addCompetitorAction(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const url = formData.get('url') as string;
    const market = formData.get('market') as string;

    if (!name || !url) return;

    await supabaseServer.from('competitors').insert({
      name,
      website_url: url.startsWith('http') ? url : `https://${url}`,
      market: market || 'INTERNATIONAL',
      priority: 'NORMAL',
    });

    revalidatePath('/dashboard/veille');
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Search className="text-amber-400" size={24} />
          <span>Radar de Veille Concurrentielle</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Surveillance des offres, des tarifs et des mouvements des agences au Cameroun et dans le monde.
        </p>
      </div>

      {/* FORMULAIRE : AJOUTER UN CONCURRENT */}
      <div className="bg-[#0A192F]/60 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4 flex items-center gap-2">
          <Plus size={16} className="text-[#D4AF37]" />
          <span>Ajouter un site ou une agence à surveiller</span>
        </h2>

        <form action={addCompetitorAction} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            name="name"
            required
            placeholder="Nom du concurrent (ex: Studio Tech Paris)"
            className="bg-[#050B14] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
          />

          <input
            type="text"
            name="url"
            required
            placeholder="Site web (ex: https://example.com)"
            className="bg-[#050B14] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
          />

          <select
            name="market"
            className="bg-[#050B14] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="INTERNATIONAL">Marché International / Diaspora</option>
            <option value="CAMEROON">Marché Cameroun / Régional</option>
          </select>

          <button
            type="submit"
            className="bg-[#D4AF37] hover:bg-[#c29d2b] text-[#050B14] font-bold rounded-xl text-sm transition cursor-pointer flex items-center justify-center gap-2 py-2.5"
          >
            <Globe size={16} />
            <span>Mettre sous surveillance</span>
          </button>
        </form>
      </div>

      {/* LISTE DES CONCURRENTS ACTIFS */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Agences sous surveillance active ({competitors?.length || 0})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(competitors || []).map((comp) => (
            <div key={comp.id} className="bg-[#0A192F]/40 border border-slate-800 p-4 rounded-xl flex justify-between items-center">
              <div>
                <h4 className="font-bold text-white text-sm">{comp.name}</h4>
                <p className="text-xs text-slate-400">{comp.website_url}</p>
              </div>
              <span className="text-[10px] font-bold px-2 py-1 rounded-md bg-slate-800 text-slate-300">
                {comp.market}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* FLUX DES OPPORTUNITÉS DÉTECTÉES */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Zap className="text-amber-400" size={20} />
          <span>Opportunités Détectées pour MASTER DIGITAL STUDIO</span>
        </h3>

        {(!observations || observations.length === 0) ? (
          <p className="text-sm text-slate-400">Aucune observation consignée pour le moment.</p>
        ) : (
          <div className="space-y-4">
            {observations.map((obs) => (
              <div key={obs.id} className="bg-[#0A192F]/50 border border-slate-800 p-6 rounded-2xl space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#D4AF37]">{obs.competitors?.name || 'Concurrent'}</span>
                  <span className="text-slate-400">{new Date(obs.observed_at).toLocaleDateString()}</span>
                </div>

                <div className="text-sm text-slate-300 font-medium">
                  {obs.ai_summary}
                </div>

                <div className="bg-[#050B14] p-3.5 rounded-xl border border-slate-800/80 text-xs text-amber-300 flex items-start gap-2">
                  <ShieldCheck size={16} className="shrink-0 text-amber-400 mt-0.5" />
                  <span><strong>Opportunité pour nous :</strong> {obs.market_opportunity}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}