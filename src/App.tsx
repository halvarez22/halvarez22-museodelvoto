/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Sidebar from "./components/Sidebar";
import ExhibitCard from "./components/ExhibitCard";
import ExhibitModal from "./components/ExhibitModal";
import AICurator from "./components/AICurator";
import { MUSEUM_DATA } from "./data/exhibits";
import { Room, Exhibit } from "./types";
import { Search, Info } from "lucide-react";

export default function App() {
  const [activeRoomId, setActiveRoomId] = useState<string>(MUSEUM_DATA[0].id);
  const [selectedExhibit, setSelectedExhibit] = useState<Exhibit | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const activeRoom = MUSEUM_DATA.find((r) => r.id === activeRoomId) || MUSEUM_DATA[0];

  const filteredExhibits = activeRoom.exhibits.filter(
    (e) =>
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-ochre-100 dark:bg-ochre-950 museum-grid">
      <Sidebar 
        rooms={MUSEUM_DATA} 
        activeRoom={activeRoomId} 
        onSelectRoom={setActiveRoomId} 
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      <main className="flex-grow p-8 lg:p-12 max-w-5xl">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono text-ochre-500 dark:text-ochre-500 uppercase tracking-widest block mb-2">
              SALA {activeRoomId.toUpperCase()}
            </span>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-ochre-900 dark:text-white leading-tight">
              {activeRoom.title}
            </h2>
            <p className="mt-4 text-ochre-700 dark:text-ochre-300 text-lg leading-relaxed">
              {activeRoom.description}
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ochre-400 dark:text-ochre-500" size={16} />
            <input
              type="text"
              placeholder="Buscar en esta sala..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-ochre-200/50 dark:bg-ochre-900 border border-ochre-300/50 dark:border-ochre-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-mexico-green/20 focus:border-mexico-green transition-all dark:text-white dark:placeholder:text-ochre-600"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredExhibits.map((exhibit) => (
              <ExhibitCard
                key={exhibit.id}
                exhibit={exhibit}
                onClick={() => setSelectedExhibit(exhibit)}
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredExhibits.length === 0 && (
          <div className="text-center py-24 bg-ochre-200/30 dark:bg-ochre-900/50 rounded-2xl border border-dashed border-ochre-300 dark:border-ochre-800">
            <Search size={48} className="mx-auto text-ochre-300 dark:text-ochre-800 mb-4" />
            <h3 className="text-ochre-600 dark:text-ochre-400 font-serif text-xl">No se encontraron piezas</h3>
            <p className="text-ochre-500 dark:text-ochre-600 text-sm mt-1">Prueba con otros términos de búsqueda</p>
          </div>
        )}

        <footer className="mt-24 pt-12 border-t border-ochre-300/50 dark:border-ochre-800 flex flex-col md:flex-row justify-between items-center text-ochre-500 dark:text-ochre-500 text-xs gap-4">
          <div className="flex items-center space-x-4">
             <div className="flex items-center space-x-1">
               <div className="w-2 h-2 rounded-full bg-mexico-green" />
               <span>Democracia</span>
             </div>
             <div className="flex items-center space-x-1">
               <div className="w-2 h-2 rounded-full bg-mexico-red" />
               <span>Historia</span>
             </div>
          </div>
          <div className="flex items-center space-x-2">
            <Search size={14} className="opacity-0 w-0 h-0" /> {/* Placeholder for alignment if needed */}
            <Info size={14} />
            <span>Proyecto académico sobre la evolución electoral en México.</span>
          </div>
        </footer>
      </main>

      <ExhibitModal 
        exhibit={selectedExhibit} 
        onClose={() => setSelectedExhibit(null)} 
      />

      <AICurator />
    </div>
  );
}
