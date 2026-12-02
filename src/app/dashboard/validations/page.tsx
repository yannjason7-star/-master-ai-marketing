import React from 'react';
import { supabaseServer } from '@/lib/supabaseServer';
import { revalidatePath } from 'next/cache';
import { Check, Sparkles, Clock, AlertCircle } from 'lucide-react';

export const instant = false;
export default async function ValidationsPage() {
  // 1. Récupération des publications en attente d'approbation
  const { data: pendingPosts, error } = await supabaseServer
    .from('content_items')
    .select('*')
    .eq('status', 'PENDING_APPROVAL')
    .order('created_at', { ascending: false });

  // 2. Action serveur exécutée lors du clic sur "Approuver"
  async function approvePostAction(formData: FormData) {
    'use server';
    const id = formData.get('postId') as string;

    await supabaseServer
      .from('content_items')
      .update({
        status: 'APPROVED',
        scheduled_for: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // Planifié dans 2h
      })
      .eq('id', id);

    // Rafraîchit instantanément l'affichage sans recharger toute la page
    revalidatePath('/dashboard/validations');
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* En-tête de la page */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            Publications en attente d'approbation
            <span className="text-xs font-mono bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30 px-2.5 py-0.5 rounded-full">
              {pendingPosts?.length || 0} en attente
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Examine les créations produites par Content AI et Creative AI avant diffusion.
          </p>
        </div>
      </div>

      {/* Si aucune publication n'est en attente */}
      {(!pendingPosts || pendingPosts.length === 0) ? (
        <div className="border border-dashed border-slate-800 rounded-xl p-12 text-center bg-slate-900/20">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-3">
            <Check size={24} />
          </div>
          <h3 className="text-lg font-semibold text-white">Tout est à jour !</h3>
          <p className="text-sm text-slate-400 mt-1 max-w-md mx-auto">
            Aucun contenu n'attend ta validation. Tu peux lancer une nouvelle génération d'agents depuis l'orchestrateur.
          </p>
        </div>
      ) : (
        /* Liste des publications en attente sous forme de cartes */
        <div className="grid gap-8">
          {pendingPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[#0A192F]/40 border border-slate-800 rounded-2xl p-6 shadow-xl grid lg:grid-cols-12 gap-8 items-start"
            >
              {/* Colonne Gauche : Aperçu du Visuel 1080x1080 (4 colonnes) */}
              <div className="lg:col-span-5 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-[#00F0FF]" /> Visuel généré (1080x1080)
                </span>
                
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#050B14] aspect-square relative group">
                  <img
                    src={post.image_url || '/api/og'}
                    alt="Visuel généré"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                  <strong className="text-slate-300">Prompt IA :</strong> {post.image_prompt?.slice(0, 110)}...
                </div>
              </div>

              {/* Colonne Droite : Texte rédigé et Validation (7 colonnes) */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-5">
                <div>
                  {/* Badges : Score qualité et Cible */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-950 text-[#00F0FF] border border-[#00F0FF]/30">
                      Score Qualité : {post.quality_score}/10
                    </span>
                    <span className="text-xs text-slate-400 bg-slate-800/60 px-3 py-1 rounded-full">
                      Cible : {post.target_audience?.slice(0, 45)}...
                    </span>
                  </div>

                  {/* Accroche (Hook) */}
                  <h3 className="text-lg font-bold text-white mb-3">
                    {post.post_hook}
                  </h3>

                  {/* Corps du message */}
                  <div className="text-sm text-slate-300 whitespace-pre-line bg-slate-900/40 p-4 rounded-xl border border-slate-800/60 leading-relaxed mb-4 max-h-60 overflow-y-auto">
                    {post.post_body}
                  </div>

                  {/* Appel à l'action & Hashtags */}
                  <div className="space-y-2 text-xs">
                    <p className="text-[#00F0FF] font-semibold">
                      👉 {post.call_to_action}
                    </p>
                    <p className="text-slate-400">
                      {(post.hashtags || []).join(' ')}
                    </p>
                  </div>
                </div>

                {/* Zone d'action : Bouton d'approbation */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock size={14} />
                    <span>Créé le {new Date(post.created_at).toLocaleDateString()}</span>
                  </div>

                  {/* Formulaire Server Action */}
                  <form action={approvePostAction}>
                    <input type="hidden" name="postId" value={post.id} />
                    <button
                      type="submit"
                      className="flex items-center gap-2 bg-[#00F0FF] hover:bg-[#00d8e6] text-[#050B14] font-bold px-6 py-2.5 rounded-xl text-sm transition shadow-lg shadow-[#00F0FF]/20 cursor-pointer"
                    >
                      <Check size={18} />
                      <span>Approuver et Planifier</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}