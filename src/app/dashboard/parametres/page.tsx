import React from 'react';
import { supabaseServer } from '@/lib/supabaseServer';
import { revalidatePath } from 'next/cache';
import { Sliders, ShieldAlert, Check, ShieldCheck, Power } from 'lucide-react';

export const instant = false;

export default async function SettingsPage() {
  const { data: settings } = await supabaseServer.from('app_settings').select('*').single();

  // Action serveur pour changer de niveau d'autonomie
  async function updateAutonomyLevelAction(formData: FormData) {
    'use server';
    const level = parseInt(formData.get('level') as string, 10);
    if (![1, 2, 3].includes(level)) return;

    await supabaseServer
      .from('app_settings')
      .update({ autonomy_level: level, updated_at: new Date().toISOString() })
      .eq('id', settings?.id);

    revalidatePath('/dashboard/parametres');
    revalidatePath('/dashboard');
  }

  // Action serveur pour basculer le Kill Switch (Arrêt d'urgence)
  async function toggleKillSwitchAction() {
    'use server';
    const newStatus = !settings?.is_kill_switch_active;

    await supabaseServer
      .from('app_settings')
      .update({ is_kill_switch_active: newStatus, updated_at: new Date().toISOString() })
      .eq('id', settings?.id);

    revalidatePath('/dashboard/parametres');
    revalidatePath('/dashboard');
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Sliders className="text-purple-400" size={24} />
          <span>Paramètres & Gouvernance de l'IA</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Contrôle des permissions, gestion des 3 niveaux d'autonomie et arrêt d'urgence.
        </p>
      </div>

      {/* 1. SECTION ARRÊT D'URGENCE (KILL SWITCH) */}
      <div className={`p-6 rounded-2xl border transition ${settings?.is_kill_switch_active ? 'bg-red-950/40 border-red-800' : 'bg-[#0A192F]/60 border-slate-800'}`}>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldAlert className={settings?.is_kill_switch_active ? 'text-red-400' : 'text-slate-400'} size={20} />
              <span>Arrêt d'Urgence Général (Kill Switch)</span>
            </h2>
            <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
              En cas d'activation, toutes les publications automatiques, les appels cron et les générations sont gelés instantanément au niveau du serveur.
            </p>
          </div>

          <form action={toggleKillSwitchAction}>
            <button
              type="submit"
              className={`flex items-center gap-2 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer ${
                settings?.is_kill_switch_active
                  ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              <Power size={16} />
              <span>{settings?.is_kill_switch_active ? 'SYSTÈME GELÉ (Désactiver)' : 'ACTIVER L\'ARRÊT'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* 2. SÉLECTEUR DES 3 NIVEAUX D'AUTONOMIE */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <ShieldCheck className="text-[#00F0FF]" size={20} />
          <span>Niveau d'Autonomie Opérationnelle</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* NIVEAU 1 */}
          <div className={`p-5 rounded-2xl border transition relative flex flex-col justify-between ${settings?.autonomy_level === 1 ? 'bg-[#00F0FF]/10 border-[#00F0FF]' : 'bg-[#0A192F]/40 border-slate-800'}`}>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-[#00F0FF] uppercase tracking-wider">Niveau 1</span>
                {settings?.autonomy_level === 1 && <span className="bg-[#00F0FF] text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full">ACTIF</span>}
              </div>
              <h3 className="font-bold text-white text-base mb-2">Autonomie Contrôlée</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Les agents conçoivent tout, mais <strong>rien ne part sur Facebook</strong> sans un clic humain sur « Approuver ». Idéal pour débuter en totale sécurité.
              </p>
            </div>

            <form action={updateAutonomyLevelAction} className="mt-5">
              <input type="hidden" name="level" value="1" />
              <button
                type="submit"
                disabled={settings?.autonomy_level === 1}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${settings?.autonomy_level === 1 ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-[#00F0FF] text-slate-950 hover:bg-[#00d8e6]'}`}
              >
                {settings?.autonomy_level === 1 ? 'Niveau actuel' : 'Choisir le Niveau 1'}
              </button>
            </form>
          </div>

          {/* NIVEAU 2 */}
          <div className={`p-5 rounded-2xl border transition relative flex flex-col justify-between ${settings?.autonomy_level === 2 ? 'bg-[#D4AF37]/10 border-[#D4AF37]' : 'bg-[#0A192F]/40 border-slate-800'}`}>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Niveau 2</span>
                {settings?.autonomy_level === 2 && <span className="bg-[#D4AF37] text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full">ACTIF</span>}
              </div>
              <h3 className="font-bold text-white text-base mb-2">Autonomie Programmée</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Les publications ayant un <strong>score qualité supérieur à 8,5/10</strong> sont planifiées automatiquement. Tu es alerté en cas d'anomalie.
              </p>
            </div>

            <form action={updateAutonomyLevelAction} className="mt-5">
              <input type="hidden" name="level" value="2" />
              <button
                type="submit"
                disabled={settings?.autonomy_level === 2}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${settings?.autonomy_level === 2 ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-[#D4AF37] text-slate-950 hover:bg-[#c29d2b]'}`}
              >
                {settings?.autonomy_level === 2 ? 'Niveau actuel' : 'Activer le Niveau 2'}
              </button>
            </form>
          </div>

          {/* NIVEAU 3 */}
          <div className={`p-5 rounded-2xl border transition relative flex flex-col justify-between ${settings?.autonomy_level === 3 ? 'bg-purple-500/10 border-purple-500' : 'bg-[#0A192F]/40 border-slate-800'}`}>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Niveau 3</span>
                {settings?.autonomy_level === 3 && <span className="bg-purple-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">ACTIF</span>}
              </div>
              <h3 className="font-bold text-white text-base mb-2">Autonomie Maximale</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Gestion autonome totale du calendrier éditorial par les agents selon les retours statistiques. Réservé après plusieurs mois de rodage.
              </p>
            </div>

            <form action={updateAutonomyLevelAction} className="mt-5">
              <input type="hidden" name="level" value="3" />
              <button
                type="submit"
                disabled={settings?.autonomy_level === 3}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${settings?.autonomy_level === 3 ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-500'}`}
              >
                {settings?.autonomy_level === 3 ? 'Niveau actuel' : 'Activer le Niveau 3'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}