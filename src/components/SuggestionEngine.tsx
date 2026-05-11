import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface SuggestionEngineProps {
  onSearch: (itemName: string) => void;
  isProcessing: boolean;
}

export const SuggestionEngine: React.FC<SuggestionEngineProps> = ({ onSearch, isProcessing }) => {
  const [itemName, setItemName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemName.trim() && !isProcessing) {
      onSearch(itemName.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-brand-900/5 border border-brand-100 flex flex-col gap-6 relative overflow-hidden"
      >
        {/* Background purely decorative */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-50 rounded-full blur-3xl opacity-50 -mr-16 -mt-16" />
        
        <div className="flex items-center gap-4">
          <div className="p-3 bg-brand-100 rounded-2xl text-brand-700">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-950 serif">Suggestion Engine</h2>
            <p className="text-sm text-brand-600">Type an item name to get creative ideas</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="e.g., glass bottle, old t-shirt..."
            disabled={isProcessing}
            className="w-full pl-14 pr-32 py-5 bg-brand-50 border-2 border-brand-200 rounded-2xl focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 transition-all text-brand-950 placeholder:text-brand-300 font-medium"
          />
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-brand-400" />
          
          <button
            type="submit"
            disabled={!itemName.trim() || isProcessing}
            className="absolute right-3 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-brand-950 text-white rounded-xl font-bold hover:bg-brand-800 transition-all active:scale-95 disabled:opacity-50 disabled:scale-100 flex items-center gap-2"
          >
            {isProcessing ? 'Thinking...' : (
              <>
                Go <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="flex flex-wrap gap-2 text-xs font-medium text-brand-400">
          <span>Try:</span>
          {['Egg carton', 'Denim jeans', 'Coffee grounds', 'Shoe box'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setItemName(item)}
              className="px-3 py-1 bg-brand-100 rounded-full hover:bg-brand-200 text-brand-600 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
