import { motion } from "motion/react";
import { Room } from "../types";
import { LayoutDashboard, ShieldAlert, GitBranch, Skull, Users, Sun, Moon } from "lucide-react";

const icons = {
  evolution: LayoutDashboard,
  frauds: ShieldAlert,
  transition: GitBranch,
  tragedies: Skull,
  inclusion: Users,
};

interface SidebarProps {
  rooms: Room[];
  activeRoom: string;
  onSelectRoom: (id: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Sidebar({ rooms, activeRoom, onSelectRoom, isDarkMode, onToggleDarkMode }: SidebarProps) {
  return (
    <div className="w-72 bg-ochre-100 dark:bg-ochre-900 border-r border-ochre-200 dark:border-ochre-800 h-screen sticky top-0 flex flex-col p-6 overflow-y-auto transition-colors duration-300">
      <div className="mb-10 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-serif font-bold text-ochre-900 dark:text-white border-b-2 border-mexico-green pb-2">
            Museo del Voto
          </h1>
          <p className="mt-2 text-xs font-mono text-ochre-600 dark:text-ochre-400 uppercase tracking-widest">
            Historia Democrática
          </p>
        </div>
        
        <button
          onClick={onToggleDarkMode}
          className="p-2 rounded-full bg-ochre-200 dark:bg-ochre-800 text-ochre-700 dark:text-ochre-300 hover:bg-ochre-300 dark:hover:bg-ochre-700 transition-colors"
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <nav className="space-y-1">
        {rooms.map((room) => {
          const Icon = icons[room.id as keyof typeof icons] || LayoutDashboard;
          const isActive = activeRoom === room.id;

          return (
            <button
              key={room.id}
              onClick={() => onSelectRoom(room.id)}
              className={`w-full text-left p-3 rounded-lg flex items-center space-x-3 transition-all ${
                isActive
                  ? "bg-ochre-900 text-white shadow-md cursor-default dark:bg-ochre-100 dark:text-ochre-900"
                  : "text-ochre-600 dark:text-ochre-400 hover:bg-ochre-200/50 dark:hover:bg-ochre-800"
              }`}
            >
              <Icon size={18} className={isActive ? "text-mexico-green" : "text-ochre-400"} />
              <span className={`text-sm font-medium ${isActive ? "font-semibold" : ""}`}>
                {room.title.split(". ")[1]}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-10">
        <div className="p-4 bg-ochre-200/50 dark:bg-ochre-800/50 rounded-xl border border-ochre-300/30 dark:border-ochre-800">
          <p className="text-[10px] font-mono text-ochre-500 dark:text-ochre-500 uppercase tracking-tighter">
            Proyecto Académico
          </p>
          <div className="mt-2 flex -space-x-1">
             <div className="w-3 h-3 rounded-full bg-mexico-green" />
             <div className="w-3 h-3 rounded-full bg-ochre-100 dark:bg-ochre-700 border border-ochre-200 dark:border-ochre-600" />
             <div className="w-3 h-3 rounded-full bg-mexico-red" />
          </div>
        </div>
      </div>
    </div>
  );
}
