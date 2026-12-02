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
      {/* 1. BARRE LATÉRALE GAUCHE */}
      <aside className="w-64 border-r border-slate-800 bg-[#0A192F]/80 flex flex-col justify-between p-6 shrink-0">
        <div>
          {/* Logo du Studio */}
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Master AI Marketing
            </span>
            <h2 className="text-lg font-black tracking-tight text-white mt-0.5">
              CONTROL CENTER
            </h2>
          </div>

          {/* Navigation active vers les 5 rubriques */}
          <nav className="space-y-1.5">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 transition"
            >
              <LayoutDashboard size={18} className="text-[#D4AF37]" />
              <span>Vue Globale</span>
            </Link>

            <Link
              href="/dashboard/validations"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 transition"
            >
              <CheckCircle size={18} className="text-[#00F0FF]" />
              <span>Validations</span>
            </Link>

            <Link
              href="/dashboard/calendrier"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 transition"
            >
              <Calendar size={18} className="text-emerald-400" />
              <span>Calendrier</span>
            </Link>

            <Link
              href="/dashboard/veille"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 transition"
            >
              <Search size={18} className="text-amber-400" />
              <span>Veille & Marché</span>
            </Link>

            <Link
              href="/dashboard/parametres"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 transition"
            >
              <Sliders size={18} className="text-purple-400" />
              <span>Paramètres</span>
            </Link>
          </nav>
        </div>

        {/* Badge d'état en bas de menu */}
        <div className="bg-[#050B14] border border-slate-800 p-3.5 rounded-xl text-xs space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-emerald-400">Système Opérationnel</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            MASTER DIGITAL STUDIO instance privée connectée à Meta & Supabase.
          </p>
        </div>
      </aside>

      {/* 2. ZONE DE CONTENU PRINCIPALE */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-800 px-8 flex items-center justify-between bg-[#0A192F]/40 backdrop-blur shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 px-3 py-1 rounded-full font-mono font-bold">
              PAGE ID : 1465355409997877
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg">
            <ShieldAlert size={14} className="text-emerald-400" />
            <span>Sécurité : <strong>Active</strong></span>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}