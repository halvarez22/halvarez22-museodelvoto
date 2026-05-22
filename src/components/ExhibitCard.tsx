import { motion } from "motion/react";
import { Exhibit } from "../types";
import { ExternalLink, Calendar } from "lucide-react";

interface ExhibitCardProps {
  exhibit: Exhibit;
  onClick: () => void;
}

export default function ExhibitCard({ exhibit, onClick }: ExhibitCardProps) {
  return (
    <motion.div
      layoutId={exhibit.id}
      onClick={onClick}
      className="exhibit-card p-6 cursor-pointer flex flex-col h-full"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-mono bg-ochre-100 dark:bg-ochre-800 px-2 py-1 rounded text-ochre-500 dark:text-ochre-400 uppercase tracking-widest">
          Sala {exhibit.category}
        </span>
        {exhibit.year && (
          <div className="flex items-center text-ochre-400 dark:text-ochre-500 text-xs">
            <Calendar size={12} className="mr-1" />
            <span className="font-mono">{exhibit.year}</span>
          </div>
        )}
      </div>

      <h3 className="text-xl font-serif font-semibold text-ochre-900 dark:text-white mb-2 leading-tight">
        {exhibit.title}
      </h3>
      
      <p className="text-ochre-600 dark:text-ochre-400 text-sm line-clamp-3 flex-grow">
        {exhibit.description}
      </p>

      <div className="mt-4 pt-4 border-t border-ochre-100 dark:border-ochre-800 flex items-center justify-between text-mexico-green">
        <span className="text-xs font-semibold uppercase tracking-wider">Ver detalles</span>
        <ExternalLink size={14} />
      </div>
    </motion.div>
  );
}
