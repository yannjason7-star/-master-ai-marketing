import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  CheckCircle, 
  Calendar, 
  Search, 
  Sliders, 
  ShieldAlert 
} from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#050B14] text-slate-100 flex">
      {/* 1. BARRE LATÉRALE GAUCHE (Navigation) */}
      <aside className="w-64 border-r border-slate-800 bg-[#0A192F]/60 flex flex-col justify-between p-6">
        <div>
          {/* Logo du Studio */}
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00F0FF]">
              Master AI Marketing
            </span>
            <h2 className="text-lg font-black tracking-tight text-white mt-1">
              CONTROL CENTER
            </h2>
          </div>

          {/* Liens de navigation */}
          <nav className="space-y-2">
            <Link
              href="/dashboard/validations"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30 transition"
            >
              <CheckCircle size={18} />
              <span>Validations</span>
            </Link>

            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800/50 transition"
            >
              <LayoutDashboard size={18} />
              <span>Vue Globale</span>
            </Link>

            <div className="pt-4 pb-2 text-[10px] uppercase font-bold tracking-wider text-slate-500">
              Automatisation
            </div>

            <div className="flex items-center gap-3 px-3 py-2 text-sm text-slate-500 cursor-not-allowed">
              <Calendar size={18} />
              <span>Calendrier (Phase 6)</span>
            </div>

            <div className="flex items-center gap-3 px-3 py-2 text-sm text-slate-500 cursor-not-allowed">
              <Search size={18} />
              <span>Veille (Phase 7)</span>
            </div>

            <div className="flex items-center gap-3 px-3 py-2 text-sm text-slate-500 cursor-not-allowed">
              <Sliders size={18} />
              <span>Paramètres (Phase 9)</span>
            </div>
          </nav>
        </div>

        {/* Pied de navigation : Statut Niveau 1 */}
        <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg text-xs space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-emerald-400">Niveau 1 Actif</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Supervision humaine obligatoire avant publication.
          </p>
        </div>
      </aside>

      {/* 2. ZONE DE CONTENU PRINCIPALE */}
      <div className="flex-1 flex flex-col">
        {/* Bandeau d'en-tête */}
        <header className="h-16 border-b border-slate-800 px-8 flex items-center justify-between bg-[#0A192F]/30 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-mono">
              MASTER DIGITAL STUDIO • PRIVATE INSTANCE
            </span>
          </div>

          {/* Indicateur de sécurité Kill Switch */}
          <div className="flex items-center gap-2 text-xs bg-red-950/40 border border-red-800/40 text-red-300 px-3 py-1.5 rounded-md">
            <ShieldAlert size={14} className="text-red-400" />
            <span>Kill Switch : <strong>PRÊT (Normal)</strong></span>
          </div>
        </header>

        {/* Contenu de la page */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}