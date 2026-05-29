import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Users,
  CheckCircle2,
  TrendingUp,
  Globe,
  Heart,
} from 'lucide-react';

export default function About() {

  const timeline = [
    {
      year: 'Foundation',
      title: 'She Can Foundation Established',
      description:
        'She Can Foundation was founded with a mission to empower women and create equal opportunities for underprivileged communities.',
    },
    {
      year: 'Registration',
      title: 'Registered NGO',
      description:
        'The organization was officially registered under the Indian Society Registration Act of 1860.',
    },
    {
      year: 'Women Empowerment',
      title: 'Community Support Programs',
      description:
        'The foundation started initiatives focused on education, healthcare awareness, leadership, and skill development for women.',
    },
    {
      year: 'Growth',
      title: 'Expanding Impact',
      description:
        'She Can Foundation continues to support and uplift women through awareness programs, training sessions, and social initiatives.',
    },
  ];

  const team = [
    {
      name: 'Reeta Mishra',
      role: 'Founder & President',
      image: 'RM',
      bio: 'Leading She Can Foundation with a vision to empower women and create social impact.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description:
        'We lead with empathy and understanding in everything we do.',
    },
    {
      icon: Users,
      title: 'Community',
      description:
        'Together we are stronger, building networks that create lasting change.',
    },
    {
      icon: TrendingUp,
      title: 'Growth',
      description:
        'We encourage continuous learning and development for women.',
    },
    {
      icon: Globe,
      title: 'Inclusivity',
      description:
        'We believe every woman deserves equal opportunities and support.',
    },
  ];

  return (
    <div className="pt-20">

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-white dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-950 overflow-hidden">

        <div className="absolute inset-0">
          <div className="absolute top-20 right-0 w-96 h-96 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-3xl opacity-30 animate-pulse"></div>

          <div
            className="absolute bottom-20 left-0 w-96 h-96 bg-pink-300 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-3xl opacity-30 animate-pulse"
            style={{ animationDelay: '1s' }}
          ></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >

            <div className="inline-block px-4 py-2 bg-white dark:bg-gray-800 rounded-full mb-6 shadow-lg">
              <span className="text-purple-700 dark:text-purple-400 font-medium">
                About Us
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900 dark:text-white">
              Our{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Story
              </span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              She Can Foundation is a non-profit organization dedicated to empowering underprivileged women through education, training, healthcare awareness, and equal opportunities. Registered under the Indian Society Registration Act of 1860, the foundation works to create a more equitable society where every woman has the support and resources needed to succeed.
            </p>

          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white dark:bg-gray-950">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid md:grid-cols-2 gap-12">

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >

              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl opacity-5 group-hover:opacity-10 transition-opacity"></div>

              <div className="relative bg-white dark:bg-gray-900 rounded-3xl p-10 shadow-xl border border-purple-100 dark:border-purple-900">

                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>

                <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                  Our Mission
                </h2>

                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                  To empower women through accessible education, awareness, skill development, and community support while creating opportunities for a better future.
                </p>

                <div className="space-y-3">

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Promote education and awareness
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Support women through skill development
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Create positive social impact
                    </span>
                  </div>

                </div>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >

              <div className="absolute inset-0 bg-gradient-to-br from-pink-600 to-purple-600 rounded-3xl opacity-5 group-hover:opacity-10 transition-opacity"></div>

              <div className="relative bg-white dark:bg-gray-900 rounded-3xl p-10 shadow-xl border border-pink-100 dark:border-pink-900">

                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6">
                  <Eye className="w-8 h-8 text-white" />
                </div>

                <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                  Our Vision
                </h2>

                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                  A society where every woman has equal access to opportunities, support, education, and the confidence to achieve her goals.
                </p>

                <div className="space-y-3">

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-pink-600 dark:text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Equal opportunities for women
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-pink-600 dark:text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Empowered and independent communities
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-pink-600 dark:text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Sustainable social development
                    </span>
                  </div>

                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-white dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-950">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Our Journey
            </h2>
          </div>

          <div className="space-y-10">

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl border border-purple-100 dark:border-purple-900"
              >

                <div className="text-3xl font-bold text-purple-600 mb-3">
                  {item.year}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white dark:bg-gray-950">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Leadership
            </h2>

          </div>

          <div className="grid md:grid-cols-1 gap-8 max-w-xl mx-auto">

            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl border border-purple-100 dark:border-purple-900 text-center"
              >

                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                  {member.image}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>

                <p className="text-purple-600 dark:text-purple-400 font-medium mb-3">
                  {member.role}
                </p>

                <p className="text-gray-600 dark:text-gray-400">
                  {member.bio}
                </p>

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid md:grid-cols-4 gap-8 text-center text-white">

            {[
              { number: '1860', label: 'Society Registration Act' },
              { number: 'NGO', label: 'Registered Organization' },
              { number: 'Women', label: 'Empowerment Focus' },
              { number: 'India', label: 'Supporting Communities' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >

                <div className="text-5xl font-bold mb-2">
                  {stat.number}
                </div>

                <div className="text-purple-100">
                  {stat.label}
                </div>

              </motion.div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
}