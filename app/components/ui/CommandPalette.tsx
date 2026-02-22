import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, File, User, Settings, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';
interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}
export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (!isOpen) {



          // This is handled by the parent usually, but we can't open ourselves from here easily
          // without a global context.
          // For this implementation, we rely on the parent passing isOpen.
        }}if (e.key === 'Escape' && isOpen) {onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);
  // Mock results
  const results = [
  {
    type: 'Page',
    label: 'Dashboard',
    icon: File,
    shortcut: 'G D'
  },
  {
    type: 'Page',
    label: 'Analytics',
    icon: File,
    shortcut: 'G A'
  },
  {
    type: 'Page',
    label: 'Users',
    icon: User,
    shortcut: 'G U'
  },
  {
    type: 'Page',
    label: 'Settings',
    icon: Settings,
    shortcut: 'G S'
  },
  {
    type: 'Action',
    label: 'Create New User',
    icon: User,
    shortcut: 'C U'
  },
  {
    type: 'Action',
    label: 'Invite Team Member',
    icon: User,
    shortcut: ''
  },
  {
    type: 'Action',
    label: 'Change Theme',
    icon: Command,
    shortcut: '⌘ T'
  }];

  const filteredResults = results.filter((item) =>
  item.label.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <AnimatePresence>
      {isOpen &&
      <>
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" />

          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] pointer-events-none px-4">
            <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: -20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: -20
            }}
            transition={{
              duration: 0.2
            }}
            className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden pointer-events-auto flex flex-col max-h-[60vh]">

              <div className="flex items-center px-4 py-3 border-b border-gray-100">
                <Search className="h-5 w-5 text-gray-400 mr-3" />
                <input
                autoFocus
                type="text"
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent border-none outline-none text-gray-900 placeholder-gray-400 text-base"
                value={query}
                onChange={(e) => setQuery(e.target.value)} />

                <div className="flex items-center gap-1">
                  <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">
                    ESC
                  </span>
                </div>
              </div>

              <div className="overflow-y-auto p-2">
                {filteredResults.length === 0 ?
              <div className="py-12 text-center text-gray-500 text-sm">
                    No results found.
                  </div> :

              <div className="space-y-1">
                    {filteredResults.map((item, index) =>
                <button
                  key={index}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-gray-100 group transition-colors text-left"
                  onClick={() => {
                    console.log(`Selected: ${item.label}`);
                    onClose();
                  }}>

                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded-md text-gray-500 group-hover:bg-white group-hover:text-indigo-600 transition-colors shadow-sm">
                            <item.icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {item.label}
                            </p>
                            <p className="text-xs text-gray-500">{item.type}</p>
                          </div>
                        </div>
                        {item.shortcut &&
                  <span className="text-xs text-gray-400 font-medium tracking-wider">
                            {item.shortcut}
                          </span>
                  }
                      </button>
                )}
                  </div>
              }
              </div>

              <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500 flex justify-between">
                <span>
                  <strong>↑↓</strong> to navigate
                </span>
                <span>
                  <strong>↵</strong> to select
                </span>
              </div>
            </motion.div>
          </div>
        </>
      }
    </AnimatePresence>);

}