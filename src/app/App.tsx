import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import SplashScreen from './components/SplashScreen';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Disable scroll during splash
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setShowSplash(false);

      // Enable scroll after splash
      document.body.style.overflow = 'auto';
    }, 4000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* GLOBAL ANIMATED BACKGROUND */}
      <div className="fixed inset-0 -z-50 overflow-hidden">

        {/* Main Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#12031f] to-black" />

        {/* Purple Top Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.15),transparent_45%)]" />

        {/* Animated Center Glow */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="
            absolute
            top-[-150px]
            left-1/2
            -translate-x-1/2
            w-[750px]
            h-[750px]
            rounded-full
            bg-purple-600/20
            blur-3xl
          "
        />

        {/* Pink Orb */}
        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="
            absolute
            top-32
            left-10
            w-60
            h-60
            rounded-full
            bg-pink-500/10
            blur-3xl
          "
        />

        {/* Violet Orb */}
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="
            absolute
            bottom-10
            right-10
            w-72
            h-72
            rounded-full
            bg-violet-500/10
            blur-3xl
          "
        />

        {/* Small Floating Particles */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="
            absolute
            top-1/4
            left-1/3
            w-3
            h-3
            bg-pink-400
            rounded-full
            blur-sm
          "
        />

        <motion.div
          animate={{
            y: [0, 25, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
          className="
            absolute
            bottom-1/3
            right-1/4
            w-4
            h-4
            bg-purple-400
            rounded-full
            blur-sm
          "
        />
      </div>

      {/* SPLASH SCREEN */}
      <AnimatePresence mode="wait">
        {showSplash && <SplashScreen key="splash-screen" />}
      </AnimatePresence>

      {/* MAIN WEBSITE */}
      {!showSplash && (
        <motion.main
          initial={{
            opacity: 0,
            y: 30,
            scale: 0.98,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 1,
            ease: 'easeOut',
          }}
          className="relative z-10"
        >
          <RouterProvider router={router} />
        </motion.main>
      )}
    </div>
  );
}