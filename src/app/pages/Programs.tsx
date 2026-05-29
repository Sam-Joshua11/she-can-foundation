import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Award,
  GraduationCap,
  Heart,
  Briefcase,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Programs() {
  const [selectedCategory, setSelectedCategory] =
    useState('all');

  const categories = [
    { id: 'all', name: 'All Programs' },
    { id: 'education', name: 'Education' },
    { id: 'leadership', name: 'Leadership' },
    { id: 'wellness', name: 'Wellness' },
    { id: 'skills', name: 'Skills' },
  ];

  const programs = [
    {
      title: 'Women in Tech',
      category: 'education',
      icon: Code,
      image:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',

      description:
        'Helping women build confidence and careers in technology through hands-on learning, mentorship, and real-world projects.',

      features: [
        'Practical coding workshops',
        'Mentorship support',
        'Career preparation',
        'Portfolio building',
      ],
    },

    {
      title: 'Leadership Academy',
      category: 'leadership',
      icon: Award,
      image:
        'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop',

      description:
        'A space where women develop leadership skills, confidence, and the ability to create meaningful impact in their communities.',

      features: [
        'Leadership training',
        'Public speaking',
        'Community projects',
        'Networking sessions',
      ],
    },

    {
      title: 'Education Scholarships',
      category: 'education',
      icon: GraduationCap,
      image:
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop',

      description:
        'Supporting women and young girls in pursuing education by reducing financial barriers and creating learning opportunities.',

      features: [
        'Tuition assistance',
        'Study resources',
        'Academic mentorship',
        'Learning support',
      ],
    },

    {
      title: 'Mental Wellness',
      category: 'wellness',
      icon: Heart,
      image:
        'https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?q=80&w=1200&auto=format&fit=crop',

      description:
        'Creating safe spaces for emotional wellbeing through counseling support, group sessions, and wellness initiatives.',

      features: [
        'Counseling support',
        'Wellness workshops',
        'Mindfulness sessions',
        'Peer support groups',
      ],
    },

    {
      title: 'Career Guidance',
      category: 'skills',
      icon: TrendingUp,
      image:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop',

      description:
        'Helping women navigate career paths with guidance, resume support, interview preparation, and professional mentorship.',

      features: [
        'Resume building',
        'Interview coaching',
        'Career mentoring',
        'Job readiness',
      ],
    },

    {
      title: 'Business Skills Program',
      category: 'skills',
      icon: Briefcase,
      image:
        'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop',

      description:
        'Supporting women entrepreneurs with practical business knowledge, financial awareness, and growth opportunities.',

      features: [
        'Business fundamentals',
        'Financial guidance',
        'Marketing basics',
        'Entrepreneur support',
      ],
    },
  ];

  const filteredPrograms =
    selectedCategory === 'all'
      ? programs
      : programs.filter(
          (program) =>
            program.category === selectedCategory
        );

  return (
   <div className="relative overflow-hidden bg-white dark:bg-black text-gray-900 dark:text-white pt-20 transition-colors duration-500">
      {/* Noise Texture */}
      <div
        className="
        pointer-events-none
        absolute
        inset-0
        opacity-[0.03]
        mix-blend-soft-light
        bg-[url('https://grainy-gradients.vercel.app/noise.svg')]
        "
      />

      {/* Background */}
      {/* Background */}
<div className="fixed inset-0 -z-50 transition-colors duration-500">

  {/* LIGHT MODE */}
  <div className="absolute inset-0 bg-gradient-to-br from-white via-purple-50 to-pink-50 dark:hidden" />

  {/* DARK MODE */}
  <div className="hidden dark:block absolute inset-0 bg-gradient-to-br from-black via-[#12031f] to-black" />

  {/* Glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.15),transparent_45%)]" />

  <motion.div
    animate={{
      scale: [1, 1.08, 1],
      opacity: [0.15, 0.22, 0.15],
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
    w-[700px]
    h-[700px]
    rounded-full
    bg-purple-500/20
    blur-3xl
    "
  />

  <motion.div
    animate={{
      y: [0, -20, 0],
    }}
    transition={{
      duration: 10,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
    className="
    absolute
    left-10
    top-40
    w-60
    h-60
    rounded-full
    bg-pink-500/10
    blur-3xl
    "
  />
</div>

      {/* Hero */}
      <section className="relative py-36 md:py-44">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            whileHover={{
              scale: 1.01,
            }}
            transition={{
              duration: 0.8,
            }}
            className="text-center"
          >
            <div
              className="
              inline-flex
              items-center
              gap-2
              px-5
              py-2
              rounded-full
              bg-white/5
              border
              border-white/10
              backdrop-blur-xl
              mb-8
              "
            >
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />

              <span className="text-sm tracking-wide text-gray-300">
                Empowering Through Opportunity
              </span>
            </div>

            <h1
              className="
              text-5xl
              md:text-7xl
              font-black
              tracking-[-0.04em]
              leading-tight
              mb-8
              "
            >
              Programs That Create{' '}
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
                Real Impact
              </span>
            </h1>

            <p
              className="
              max-w-3xl
              mx-auto
              text-lg
              md:text-xl
              text-gray-400
              leading-relaxed
              "
            >
              Our programs are designed to support women
              through education, mentorship, wellness,
              leadership, and career development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() =>
                  setSelectedCategory(category.id)
                }
                className={`
                px-6
                py-3
                rounded-full
                backdrop-blur-xl
                border
                transition-all
                duration-300
                ${
                  selectedCategory === category.id
                    ? `
                    scale-105
                    bg-gradient-to-r
                    from-purple-600
                    to-pink-500
                    border-transparent
                    text-white
                    shadow-[0_0_25px_rgba(168,85,247,0.35)]
                    `
                    : `
                    bg-white/5
                    border-white/10
                    text-gray-700 dark:text-gray-300
                    hover:bg-white/10
                    `
                }
                `}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            layout
            className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-8
            "
          >
            {filteredPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                layout
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="
                group
                relative
                rounded-[28px]
                overflow-hidden
                bg-white/[0.04]
                border
                border-white/10
                backdrop-blur-xl
                hover:-translate-y-2
                hover:border-purple-400/30
                transition-all
                duration-500
                shadow-[0_0_30px_rgba(0,0,0,0.25)]
                hover:shadow-[0_0_50px_rgba(168,85,247,0.18)]
                "
              >
                {/* Ambient Hover Glow */}
                <div
                  className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-500
                  bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.12),transparent_55%)]
                  pointer-events-none
                  "
                />

                {/* Image */}
                <div className="relative h-60 overflow-hidden">
                  <ImageWithFallback
                    src={program.image}
                    alt={program.title}
                    className="
                    w-full
                    h-full
                    object-cover
                    group-hover:scale-105
                    transition-transform
                    duration-700
                    "
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  <div
                    className="
                    absolute
                    top-5
                    right-5
                    w-14
                    h-14
                    rounded-2xl
                    bg-white/10
                    border
                    border-white/10
                    backdrop-blur-md
                    flex
                    items-center
                    justify-center
                    "
                  >
                    <program.icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-8">
                  <h3 className="text-2xl font-bold mb-4">
                    {program.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed mb-7">
                    {program.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {program.features.map(
                      (feature, index) => (
                        <div
                          key={index}
                          className="
                          flex
                          items-center
                          gap-3
                          text-sm
                          text-gray-700 dark:text-gray-300
                          "
                        >
                          <div
                            className="
                            w-1.5
                            h-1.5
                            rounded-full
                            bg-gradient-to-r
                            from-orange-400
                            to-purple-400
                            "
                          />

                          <span>{feature}</span>
                        </div>
                      )
                    )}
                  </div>

                  <button
                    className="
                    group/button
                    w-full
                    py-4
                    rounded-2xl
                    bg-gradient-to-r
                    from-purple-600
                    via-pink-500
                    to-orange-500
                    font-semibold
                    shadow-[0_0_25px_rgba(168,85,247,0.25)]
                    hover:shadow-[0_0_35px_rgba(236,72,153,0.35)]
                    transition-all
                    duration-300
                    flex
                    items-center
                    justify-center
                    gap-3
                    "
                  >
                    Learn More

                    <ArrowRight
                      className="
                      w-5
                      h-5
                      group-hover/button:translate-x-1
                      transition-transform
                      "
                    />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-28">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
            }}
            className="
            relative
            overflow-hidden
            rounded-[36px]
            border
            border-gray-200 dark:border-white/10
         bg-white dark:bg-white/[0.05]
            backdrop-blur-2xl
            px-8
            py-16
            md:px-16
            text-center
            "
          >
            {/* CTA Glow */}
            <div
              className="
              absolute
              inset-0
              bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.18),transparent_50%)]
              "
            />

            {/* Floating Orb */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="
              absolute
              top-10
              right-10
              w-40
              h-40
              rounded-full
              bg-pink-500/20
              blur-3xl
              "
            />

            <div className="relative">
              <h2
                className="
                text-4xl
                md:text-5xl
                font-black
                tracking-[-0.04em]
                mb-6
                leading-tight
                "
              >
                Together We Can Create{' '}
                <span
                  className="
                  bg-gradient-to-r
                  from-orange-400
                  to-pink-400
                  bg-clip-text
                  text-transparent
                  "
                >
                  Lasting Change
                </span>
              </h2>

              <p
                className="
                max-w-3xl
                mx-auto
                text-lg
                text-gray-400
                leading-relaxed
                mb-10
                "
              >
                Every opportunity, every mentorship,
                and every program helps women build
                stronger futures for themselves and
                their communities.
              </p>

              <div
                className="
                flex
                flex-col
                sm:flex-row
                justify-center
                gap-5
                "
              >
                <Link
                  to="/volunteer"
                  className="
                  px-10
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-purple-600
                  to-pink-500
                  font-semibold
                  shadow-[0_0_30px_rgba(168,85,247,0.35)]
                  hover:-translate-y-1
                  transition-all
                  duration-300
                  "
                >
                  Join Our Mission
                </Link>

                <Link
                  to="/contact"
                  className="
                  px-10
                  py-4
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  font-semibold
                  hover:bg-white/10
                  transition-all
                  duration-300
                  "
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}