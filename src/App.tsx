import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Calendar, 
  Code2, 
  ChevronRight, 
  Lightbulb, 
  ListChecks, 
  Zap, 
  ShieldCheck, 
  AlertTriangle,
  Terminal,
  Copy,
  Check,
  Menu,
  X
} from 'lucide-react';
import { syllabusData, Week, Session } from './data/syllabus';

const CodeBlock = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-lg overflow-hidden bg-zinc-900 border border-zinc-200 my-4 shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-800 border-b border-zinc-700">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-zinc-400" />
          <span className="text-xs font-mono text-zinc-400">Main.java</span>
        </div>
        <button 
          onClick={copyToClipboard}
          className="p-1.5 hover:bg-zinc-700 rounded-md transition-colors text-zinc-400 hover:text-white"
          title="Copiar código"
        >
          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto font-mono text-sm leading-relaxed text-zinc-100">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default function App() {
  const [selectedWeekNum, setSelectedWeekNum] = useState(5);
  const [selectedDia, setSelectedDia] = useState<'Lunes' | 'Miércoles'>('Lunes');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setIsScrolled(e.currentTarget.scrollTop > 50);
  };

  const selectedWeek = syllabusData.find(w => w.numero === selectedWeekNum) || syllabusData[0];
  const selectedSession = selectedWeek.sesiones.find(s => s.dia === selectedDia) || selectedWeek.sesiones[0];

  const isSpecial = selectedWeek.esEspecial;

  // Close sidebar on mobile when week is selected
  const handleWeekSelect = (num: number) => {
    setSelectedWeekNum(num);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-white text-zinc-900 font-sans selection:bg-orange-100 selection:text-orange-900">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-72 border-r border-zinc-200 flex flex-col bg-zinc-50 z-50 transition-transform duration-300 lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-600 rounded-lg shadow-md shadow-orange-200">
              <BookOpen size={20} className="text-white" />
            </div>
            <h1 className="font-bold text-sm tracking-tight text-zinc-900">RUTA DS III - UCR 2026</h1>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-zinc-500 hover:text-zinc-900">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          {Array.from({ length: 18 }, (_, i) => i + 1).map((num) => {
            const weekInfo = syllabusData.find(w => w.numero === num);
            const isActive = selectedWeekNum === num;
            
            return (
              <button
                key={num}
                onClick={() => handleWeekSelect(num)}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-white text-orange-600 border border-orange-200 shadow-sm' 
                    : 'hover:bg-zinc-200/50 text-zinc-500 hover:text-zinc-900'
                }`}
              >
                <div className="flex flex-col items-start">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-orange-600' : 'text-zinc-400'}`}>
                    Semana {num.toString().padStart(2, '0')}
                  </span>
                  <span className="text-sm font-semibold truncate max-w-[160px]">
                    {weekInfo && weekInfo.sesiones.length > 0 
                      ? weekInfo.sesiones[0].tema.split('(')[0] 
                      : (weekInfo?.notaEspecial || 'Tema por definir')}
                  </span>
                </div>
                <ChevronRight size={16} className={`transition-transform duration-300 ${isActive ? 'rotate-90 text-orange-600' : 'opacity-0 group-hover:opacity-100'}`} />
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header / Session Selector */}
        <header className="h-20 border-b border-zinc-200 flex items-center justify-between px-4 lg:px-8 bg-white/90 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 lg:hidden text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
            <div className="flex bg-zinc-100 p-1 rounded-xl border border-zinc-200">
              {(['Lunes', 'Miércoles'] as const).map((dia) => (
                <button
                  key={dia}
                  onClick={() => setSelectedDia(dia)}
                  className={`px-4 lg:px-6 py-1.5 lg:py-2 rounded-lg text-xs lg:text-sm font-bold transition-all duration-300 ${
                    selectedDia === dia 
                      ? 'bg-white text-zinc-900 shadow-sm border border-zinc-200' 
                      : 'text-zinc-500 hover:text-zinc-700'
                  }`}
                >
                  {dia}
                </button>
              ))}
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-zinc-400 text-xs lg:text-sm font-semibold">
            <Calendar size={16} />
            <span>{selectedWeek.rangoFecha}</span>
          </div>
        </header>

        {/* Content Area */}
        <div 
          className="flex-1 overflow-y-auto custom-scrollbar bg-white"
          onScroll={handleScroll}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedWeekNum}-${selectedDia}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto px-6 py-8 lg:p-12"
            >
              <div className="mb-10 lg:mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-[10px] font-bold uppercase tracking-widest mb-4">
                  <Zap size={12} />
                  Sesión de {selectedDia}
                </div>
                <h2 className="text-3xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight leading-tight">
                  {isSpecial ? 'Semana Especial' : selectedSession?.tema}
                </h2>
              </div>

              {isSpecial ? (
                <div className="p-12 rounded-3xl bg-zinc-900 text-white text-center border border-zinc-800 shadow-2xl">
                  <div className="w-20 h-20 bg-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-orange-500/20">
                    <Zap size={40} />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold mb-6 tracking-tight">
                    {selectedWeek.notaEspecial}
                  </h3>
                  <p className="text-zinc-400 text-lg max-w-lg mx-auto leading-relaxed">
                    Esta semana está dedicada a actividades especiales de cierre, evaluación o presentación de proyectos. 
                    ¡Mucho éxito en esta etapa final!
                  </p>
                </div>
              ) : selectedSession ? (
                <div className="space-y-12 lg:space-y-16">
                  {/* 1. Metáfora */}
                  <section>
                    <div className="flex items-center gap-3 mb-4 text-orange-600">
                      <Lightbulb size={24} />
                      <h3 className="text-xl lg:text-2xl font-bold tracking-tight">Metáfora Introductoria</h3>
                    </div>
                    <div className="p-6 lg:p-8 rounded-2xl bg-orange-50 border border-orange-100 italic text-zinc-800 leading-relaxed text-lg lg:text-xl shadow-sm">
                      "{selectedSession.contenido.metafora}"
                    </div>
                  </section>

                  {/* 2. Conceptos */}
                  <section>
                    <div className="flex items-center gap-3 mb-4 text-blue-600">
                      <BookOpen size={24} />
                      <h3 className="text-xl lg:text-2xl font-bold tracking-tight">Conceptos</h3>
                    </div>
                    <p className="text-zinc-600 leading-relaxed text-base lg:text-lg">
                      {selectedSession.contenido.conceptos}
                    </p>
                  </section>

                  {/* 3. Características */}
                  <section>
                    <div className="flex items-center gap-3 mb-4 text-emerald-600">
                      <ListChecks size={24} />
                      <h3 className="text-xl lg:text-2xl font-bold tracking-tight">Características</h3>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedSession.contenido.caracteristicas.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-zinc-50 border border-zinc-100 text-zinc-700 shadow-sm">
                          <div className="mt-2 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* 4. Uso Actual */}
                  <section>
                    <div className="flex items-center gap-3 mb-4 text-purple-600">
                      <Zap size={24} />
                      <h3 className="text-xl lg:text-2xl font-bold tracking-tight">Uso Actual</h3>
                    </div>
                    <p className="text-zinc-600 leading-relaxed font-medium">
                      {selectedSession.contenido.usoActual}
                    </p>
                  </section>

                  {/* 5 & 6. Ventajas y Desventajas */}
                  <section className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    <div className="p-6 rounded-2xl bg-green-50/50 border border-green-100">
                      <div className="flex items-center gap-3 mb-4 text-green-600">
                        <ShieldCheck size={24} />
                        <h3 className="text-xl font-bold tracking-tight">Ventajas</h3>
                      </div>
                      <ul className="space-y-3">
                        {selectedSession.contenido.ventajas.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-zinc-700 text-sm font-medium">
                            <Check size={16} className="text-green-600 mt-0.5 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-6 rounded-2xl bg-red-50/50 border border-red-100">
                      <div className="flex items-center gap-3 mb-4 text-red-600">
                        <AlertTriangle size={24} />
                        <h3 className="text-xl font-bold tracking-tight">Desventajas</h3>
                      </div>
                      <ul className="space-y-3">
                        {selectedSession.contenido.desventajas.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-zinc-700 text-sm font-medium">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>

                  {/* 7. Código Java */}
                  <section>
                    <div className="flex items-center gap-3 mb-4 text-zinc-900">
                      <Code2 size={24} />
                      <h3 className="text-xl lg:text-2xl font-bold tracking-tight">Código Java (Ejemplo)</h3>
                    </div>
                    <CodeBlock code={selectedSession.contenido.codigoJava} />
                  </section>

                  {/* 8. Práctica */}
                  <section className="pb-20">
                    <div className="flex items-center gap-3 mb-4 text-orange-600">
                      <Terminal size={24} />
                      <h3 className="text-xl lg:text-2xl font-bold tracking-tight">Prácticas Sugeridas</h3>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      {selectedSession.contenido.practicas.map((practica, index) => (
                        <div 
                          key={index}
                          className="p-6 rounded-2xl bg-zinc-50 border-2 border-dashed border-zinc-200 text-zinc-800 font-bold text-base flex gap-4 items-start"
                        >
                          <span className="flex-shrink-0 w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm font-black">
                            {index + 1}
                          </span>
                          <p className="pt-1">{practica}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              ) : (
                <div className="p-12 text-center text-zinc-400">
                  No hay contenido disponible para esta sesión.
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer Fijo con Blur - Se esconde al hacer scroll */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.footer 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200/10 bg-white/30 backdrop-blur-2xl py-2 px-4 text-center"
          >
            <p className="text-[8px] sm:text-[10px] font-bold text-zinc-400 tracking-[0.2em] uppercase flex items-center justify-center gap-2 whitespace-nowrap">
              <span>RUTA DS III - UCR 2026</span>
              <span className="text-zinc-200">|</span>
              <span className="text-zinc-800">Ing. Nelson Rodriguez M.</span>
            </p>
          </motion.footer>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e4e4e7;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d4d4d8;
        }
      `}</style>
    </div>
  );
}
