import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Send, X, Loader2, User, Bot } from "lucide-react";

export default function AICurator() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<{ role: string; parts: { text: string }[] }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!message.trim() || isLoading) return;

    const userMessage = message;
    setMessage("");
    setHistory(prev => [...prev, { role: "user", parts: [{ text: userMessage }] }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, history }),
      });

      const data = await response.json();
      if (data.text) {
        setHistory(prev => [...prev, { role: "model", parts: [{ text: data.text }] }]);
      }
    } catch (error) {
      console.error("Error talking to curator:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-16 right-0 w-[400px] bg-ochre-50 dark:bg-ochre-900 rounded-2xl shadow-2xl border border-ochre-200 dark:border-ochre-800 overflow-hidden flex flex-col h-[500px]"
          >
            <div className="bg-ochre-900 dark:bg-ochre-950 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-mexico-green flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white text-sm font-semibold">Curador Virtual</h3>
                  <p className="text-ochre-400 text-[10px] uppercase tracking-widest font-mono">En línea</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-ochre-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4 bg-ochre-100 dark:bg-ochre-950/50">
              {history.length === 0 && (
                <div className="text-center py-8">
                  <Bot size={40} className="mx-auto text-ochre-300 dark:text-ochre-800 mb-4" />
                  <p className="text-ochre-600 dark:text-ochre-400 text-sm italic">
                    ¡Bienvenido al Museo! Soy tu curador virtual. ¿Tienes alguna pregunta sobre la historia del voto en México?
                  </p>
                </div>
              )}
              {history.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === "user" 
                      ? "bg-mexico-green text-white rounded-tr-none shadow-md" 
                      : "bg-ochre-50 dark:bg-ochre-800 border border-ochre-200 dark:border-ochre-700 text-ochre-800 dark:text-ochre-200 rounded-tl-none shadow-sm"
                  }`}>
                    {msg.parts[0].text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-ochre-50 dark:bg-ochre-800 border border-ochre-200 dark:border-ochre-700 p-3 rounded-2xl rounded-tl-none shadow-sm">
                    <Loader2 size={16} className="animate-spin text-ochre-400" />
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-ochre-200 dark:border-ochre-800 bg-ochre-100 dark:bg-ochre-900">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Haz una pregunta al curador..."
                  className="flex-grow text-sm border-none focus:ring-0 focus:outline-none bg-transparent dark:text-white dark:placeholder:text-ochre-600"
                />
                <button 
                  type="submit"
                  disabled={!message.trim() || isLoading}
                  className="p-2 rounded-full bg-ochre-900 dark:bg-ochre-100 text-white dark:text-ochre-900 disabled:opacity-50 transition-opacity"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-mexico-green shadow-lg flex items-center justify-center text-white relative"
      >
        <MessageSquare size={24} />
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-mexico-red rounded-full border-2 border-white animate-pulse" />
        )}
      </motion.button>
    </div>
  );
}
