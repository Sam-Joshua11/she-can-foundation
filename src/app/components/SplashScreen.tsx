import { motion } from 'framer-motion';

export default function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.2, delay: 3.5 }}
      className="fixed inset-0 z-[9999] overflow-hidden flex items-center justify-center bg-[#05010A]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#12031f] to-black" />

      {/* Top Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.20),transparent_40%)]" />

      {/* Main Ambient Glow */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.22, 0.4, 0.22],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
        absolute
        w-[550px]
        h-[550px]
        rounded-full
        bg-gradient-to-r
        from-orange-500/25
        to-purple-600/25
        blur-3xl
        "
      />

      {/* Floating Orbs */}
      <motion.div
        animate={{
          y: [0, -25, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
        absolute
        top-16
        left-10
        w-44
        h-44
        rounded-full
        bg-pink-500/10
        blur-3xl
        "
      />

      <motion.div
        animate={{
          y: [0, 25, 0],
          x: [0, -10, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
        absolute
        bottom-10
        right-10
        w-60
        h-60
        rounded-full
        bg-violet-500/10
        blur-3xl
        "
      />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(14)].map((_, i) => (
          <motion.span
            key={i}
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: i * 0.25,
            }}
            className="absolute w-[2px] h-[2px] bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${Math.random() * 20}%`,
            }}
          />
        ))}
      </div>

      {/* Main Card */}
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          y: [0, -4, 0],
          scale: 1,
        }}
        transition={{
          duration: 1.2,
          y: {
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        className="
        relative
        flex
        flex-col
        items-center
        text-center
        px-10
        py-9
        rounded-[32px]
        bg-white/[0.05]
        backdrop-blur-2xl
        border
        border-white/10
        shadow-[0_0_60px_rgba(168,85,247,0.12)]
        "
      >
        {/* Rotating Rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="
          absolute
          w-52
          h-52
          rounded-full
          border
          border-orange-400/8
          "
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="
          absolute
          w-64
          h-64
          rounded-full
          border
          border-purple-400/5
          "
        />

        {/* Logo Section */}
        <motion.div
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative"
        >
          {/* Cinematic Glow */}
          <div
            className="
            absolute
            inset-0
            scale-125
            rounded-full
            bg-orange-500/15
            blur-[90px]
            "
          />

          <motion.img
            src="/logo.png"
            alt="She Can Foundation Logo"
            initial={{
              scale: 0.4,
              opacity: 0,
              rotate: -15,
            }}
            animate={{
              scale: 1,
              opacity: 1,
              rotate: 0,
            }}
            transition={{
              duration: 1.5,
              ease: 'easeOut',
            }}
            className="
            relative
            w-36
            h-36
            md:w-44
            md:h-44
            object-contain
            brightness-110
            contrast-110
            drop-shadow-[0_0_65px_rgba(255,120,0,0.65)]
            "
          />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1,
            duration: 0.8,
          }}
          className="
          mt-5
          text-4xl
          md:text-5xl
          font-black
          text-white
          tracking-tight
          leading-tight
          "
        >
          She{' '}
          <span
            className="
            bg-gradient-to-r
            from-orange-400
            via-pink-400
            to-purple-400
            bg-clip-text
            text-transparent
            "
          >
            Can
          </span>{' '}
          Foundation
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1.5,
            duration: 1,
          }}
          className="
          mt-4
          text-gray-200
          tracking-[0.22em]
          text-[11px]
          md:text-sm
          uppercase
          "
        >
          Empowering Women • Building Futures
        </motion.p>

        {/* Accent Line */}
        <motion.div
          initial={{
            width: 0,
            opacity: 0,
          }}
          animate={{
            width: '140px',
            opacity: 1,
          }}
          transition={{
            delay: 1.8,
            duration: 1,
          }}
          className="
          h-[3px]
          mt-7
          rounded-full
          bg-gradient-to-r
          from-orange-500
          via-pink-500
          to-purple-500
          "
        />

        {/* Bottom Glow */}
        <div
          className="
          absolute
          -bottom-20
          w-72
          h-24
          rounded-full
          bg-purple-500/10
          blur-3xl
          "
        />
      </motion.div>
    </motion.div>
  );
}