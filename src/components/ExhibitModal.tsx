import { motion, AnimatePresence } from "motion/react";
import { Exhibit } from "../types";
import { X, BookOpen, Quote } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface ExhibitModalProps {
  exhibit: Exhibit | null;
  onClose: () => void;
}

export default function ExhibitModal({ exhibit, onClose }: ExhibitModalProps) {
  if (!exhibit) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-ochre-900/60 backdrop-blur-sm"
        />
        
        <motion.div
          layoutId={exhibit.id}
          className="bg-ochre-100 dark:bg-ochre-950 w-full max-w-2xl rounded-2xl overflow-hidden relative shadow-2xl flex flex-col max-h-[90vh] border border-ochre-200 dark:border-ochre-800"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-ochre-200 dark:bg-ochre-800 text-ochre-500 dark:text-ochre-400 hover:bg-ochre-300 dark:hover:bg-ochre-700 transition-colors z-10"
          >
            <X size={20} />
          </button>

          <div className="overflow-y-auto p-8 sm:p-12 bg-ochre-50/30 dark:bg-ochre-950/50">
            <div className="mb-8">
              <div className="flex items-center space-x-2 text-mexico-green mb-2">
                <Quote size={24} />
                <span className="font-mono text-xs uppercase tracking-widest font-bold">Pieza de exhibición</span>
              </div>
              <h2 className="text-4xl font-serif font-bold text-ochre-900 dark:text-white leading-tight">
                {exhibit.title}
              </h2>
              {exhibit.year && (
                <p className="text-xl font-mono text-ochre-400 dark:text-ochre-500 mt-2">{exhibit.year}</p>
              )}
            </div>

            <div className="prose prose-ochre dark:prose-invert max-w-none">
              <div className="text-ochre-700 dark:text-ochre-300 leading-relaxed text-lg">
                <ReactMarkdown>{exhibit.content}</ReactMarkdown>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-ochre-100 dark:border-ochre-800">
              <h4 className="flex items-center text-sm font-mono text-ochre-400 dark:text-ochre-500 uppercase tracking-widest mb-4">
                <BookOpen size={16} className="mr-2" />
                Fuentes y Referencias
              </h4>
              <ul className="space-y-2">
                {exhibit.sources.map((source, index) => (
                  <li key={index} className="text-sm text-ochre-500 dark:text-ochre-400 flex items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-mexico-green mt-1.5 mr-3 flex-shrink-0" />
                    {source}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="bg-ochre-50 dark:bg-ochre-950 p-4 border-t border-ochre-200 dark:border-ochre-800 flex justify-center">
             <div className="text-[10px] text-ochre-400 dark:text-ochre-600 font-mono tracking-tighter uppercase">
               Museo del Voto © 2026 - Registro de la Memoria Democrática
             </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
