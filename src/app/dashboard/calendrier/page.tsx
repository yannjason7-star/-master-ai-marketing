import React from 'react';
import { supabaseServer } from '@/lib/supabaseServer';
import { Calendar as CalendarIcon, ExternalLink, CheckCircle, Clock } from 'lucide-react';

export const instant = false;

export default async function CalendarPage() {
  // Récupération des publications approuvées, programmées ou publiées
  const { data: calendarPosts } = await supabaseServer
    .from('content_items')
    .select('*')
    .in('status', ['APPROVED', 'SCHEDULED', 'PUBLISHED'])
    .order('scheduled_for', { ascending: false });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <CalendarIcon className="text-emerald-400" size={24} />
          <span>Calendrier Éditorial & Diffusion</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Historique et planning des publications validées pour la Page Facebook MasterDigital Studio.
        </p>
      </div>

      {(!calendarPosts || calendarPosts.length === 0) ? (
        <div className="border border-dashed border-slate-800 rounded-2xl p-12 text-center bg-slate-900/20">
          <p className="text-sm text-slate-400">
            Aucune publication n'est encore programmée ou publiée. Valide des posts dans l'onglet « Validations » pour les voir apparaître ici.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {calendarPosts.map((item) => (
            <div
              key={item.id}
              className="bg-[#0A192F]/50 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            >
              <div className="flex items-start gap-4">
                {/* Miniature du visuel */}
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 shrink-0">
                  <img
                    src={item.image_url || '/api/og'}
                    alt="Miniature"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {item.status === 'PUBLISHED' ? (
                      <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/40">
                        <CheckCircle size={12} /> EN LIGNE SUR FACEBOOK
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-950 text-[#00F0FF] border border-[#00F0FF]/30">
                        <Clock size={12} /> PROGRAMMÉ
                      </span>
                    )}

                    <span className="text-xs text-slate-400">
                      {item.scheduled_for ? new Date(item.scheduled_for).toLocaleString('fr-FR', { timeZone: 'Africa/Douala' }) : 'Date automatique'}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-base max-w-2xl">
                    {item.post_hook}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-1 max-w-xl">
                    {item.post_body}
                  </p>
                </div>
              </div>

              {/* Bouton vers Facebook si publié */}
              {item.meta_post_id && (
                <a
                  href={`https://facebook.com/${item.meta_post_id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] hover:text-white bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-2.5 rounded-xl transition shrink-0"
                >
                  <span>Voir sur Facebook</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}