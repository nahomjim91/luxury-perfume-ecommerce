import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="relative overflow-hidden"
      aria-label="Toggle theme"
    >
      <div className="relative w-5 h-5">
        <motion.div
          animate={{
            scale: theme === 'light' ? 1 : 0,
            rotate: theme === 'light' ? 0 : 180,
            opacity: theme === 'light' ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Sun className="h-5 w-5 text-amber-500" />
        </motion.div>
        
        <motion.div
          animate={{
            scale: theme === 'dark' ? 1 : 0,
            rotate: theme === 'dark' ? 0 : -180,
            opacity: theme === 'dark' ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Moon className="h-5 w-5 text-blue-400" />
        </motion.div>
      </div>
      
      {/* Elegant glow effect */}
      <motion.div
        className="absolute inset-0 rounded-md"
        animate={{
          boxShadow: theme === 'dark' 
            ? '0 0 20px rgba(59, 130, 246, 0.3)' 
            : '0 0 20px rgba(245, 158, 11, 0.3)'
        }}
        transition={{ duration: 0.3 }}
        style={{ zIndex: -1 }}
      />
    </Button>
  );
}

export function ThemeToggleExpanded() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.div
      className="flex items-center gap-3 p-3 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleTheme}
        className="relative overflow-hidden min-w-[120px] justify-start"
      >
        <div className="relative w-5 h-5 mr-3">
          <motion.div
            animate={{
              scale: theme === 'light' ? 1 : 0,
              rotate: theme === 'light' ? 0 : 180,
              opacity: theme === 'light' ? 1 : 0
            }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Sun className="h-5 w-5 text-amber-500" />
          </motion.div>
          
          <motion.div
            animate={{
              scale: theme === 'dark' ? 1 : 0,
              rotate: theme === 'dark' ? 0 : -180,
              opacity: theme === 'dark' ? 1 : 0
            }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Moon className="h-5 w-5 text-blue-400" />
          </motion.div>
        </div>
        
        <motion.span
          key={theme}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="font-medium capitalize"
        >
          {theme} Mode
        </motion.span>
        
        {/* Background gradient effect */}
        <motion.div
          className="absolute inset-0 rounded-md opacity-10"
          animate={{
            background: theme === 'dark' 
              ? 'linear-gradient(45deg, rgba(59, 130, 246, 0.2), rgba(99, 102, 241, 0.2))'
              : 'linear-gradient(45deg, rgba(245, 158, 11, 0.2), rgba(251, 191, 36, 0.2))'
          }}
          transition={{ duration: 0.4 }}
        />
      </Button>
    </motion.div>
  );
}