import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
}

const sizeClasses = {
  sm: 'h-6 w-6',
  md: 'h-10 w-10',
  lg: 'h-16 w-16',
};

export default function LoadingSpinner({
  size = 'md',
  fullScreen = false,
}: LoadingSpinnerProps) {
  const spinner = (
    <div className="relative inline-flex items-center justify-center">
      <motion.div
        className={`${sizeClasses[size]} border-3 border-surface-700 border-t-primary-500 rounded-full`}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          ease: 'linear',
          repeat: Infinity,
        }}
      />
      <motion.div
        className={`absolute ${sizeClasses[size]} border-3 border-transparent border-r-primary-400 rounded-full`}
        animate={{ rotate: -360 }}
        transition={{
          duration: 2,
          ease: 'linear',
          repeat: Infinity,
        }}
      />
    </div>
  );

  if (fullScreen) {
    return (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-surface-950/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {spinner}
        </motion.div>
      </motion.div>
    );
  }

  return spinner;
}
