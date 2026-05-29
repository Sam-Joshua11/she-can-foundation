import { useState } from 'react';
import {
  motion,
  AnimatePresence,
} from 'framer-motion';

import {
  Heart,
  Users,
  Award,
  Clock,
  ChevronDown,
  Mail,
  User,
  Phone,
  MapPin,
  Briefcase,
  MessageSquare,
  Send,
  CheckCircle2,
} from 'lucide-react';

export default function Volunteer() {
  const [openFaq, setOpenFaq] =
    useState<number | null>(0);

  const [formSubmitted, setFormSubmitted] =
    useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    interest: '',
    message: '',
  });

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setFormSubmitted(true);

    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const benefits = [
    {
      icon: Heart,
      title: 'Support Real Change',
      description:
        'Help create opportunities and encouragement for women and young girls.',
    },

    {
      icon: Users,
      title: 'Meet Supportive People',
      description:
        'Connect with people who genuinely care about community and positive impact.',
    },

    {
      icon: Award,
      title: 'Learn & Grow',
      description:
        'Build confidence, communication, and leadership skills through volunteering.',
    },

    {
      icon: Clock,
      title: 'Flexible Involvement',
      description:
        'Choose opportunities that match your schedule and comfort level.',
    },
  ];

  const opportunities = [
    {
      title: 'Student Mentor',
      commitment: '2-3 hours/week',

      description:
        'Support students through guidance, encouragement, and basic career or academic mentoring.',
    },

    {
      title: 'Event Volunteer',
      commitment: 'Flexible',

      description:
        'Help during workshops, awareness events, and community activities conducted by the foundation.',
    },

    {
      title: 'Content & Social Media',
      commitment: '3-4 hours/week',

      description:
        'Assist with creating social media posts, awareness content, and community updates.',
    },

    {
      title: 'Community Support',
      commitment: 'Flexible',

      description:
        'Coordinate with local communities and help us reach women who may benefit from our programs.',
    },
  ];

  const faqs = [
    {
      question:
        'Do I need prior experience to volunteer?',

      answer:
        'No. Anyone who is genuinely interested in helping and learning can volunteer with us.',
    },

    {
      question:
        'How much time do I need to contribute?',

      answer:
        'You can volunteer based on your availability. Some roles are weekly while others are occasional.',
    },

    {
      question:
        'Can I volunteer remotely?',

      answer:
        'Yes. Some opportunities like mentoring and content support can be done remotely.',
    },

    {
      question:
        'Will I receive guidance and support?',

      answer:
        'Yes. Our team will guide you and help you understand your responsibilities clearly.',
    },

    {
      question:
        'How do I get started?',

      answer:
        'Fill out the form below and our team will contact you after reviewing your details.',
    },
  ];

  return (
    <div className="relative overflow-hidden bg-white text-gray-900 dark:bg-black dark:text-white pt-20">

      {/* Background */}
      <div className="fixed inset-0 -z-50">
       <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-white to-gray-200 dark:from-black dark:via-[#12031f] dark:to-black" />

       <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.10),transparent_45%)] dark:bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.12),transparent_45%)]" />
      </div>

      {/* Hero */}
      <section className="relative py-28">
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
              bg-gray-100 dark:bg-white/5
              border
              border-gray-200 dark:border-white/10
              backdrop-blur-xl
              mb-8
              "
            >
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />

              <span className="text-sm tracking-wide text-gray-700 dark:text-gray-300">
                Volunteer With Us
              </span>
            </div>

            <h1
              className="
              text-5xl
              md:text-7xl
              font-black
              leading-tight
              mb-8
              "
            >
              Become a{' '}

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
                Volunteer
              </span>
            </h1>

            <p
              className="
              max-w-3xl
              mx-auto
              text-lg
              md:text-xl
              text-gray-600 dark:text-gray-400
              leading-relaxed
              "
            >
              Be part of a supportive community
              working to create opportunities,
              confidence, and positive change
              for women and young girls.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
            }}
            className="text-center mb-16"
          >
            <h2
              className="
              text-4xl
              md:text-5xl
              font-black
              mb-6
              "
            >
              Why Volunteer?
            </h2>
          </motion.div>

          <div
            className="
            grid
            md:grid-cols-2
            lg:grid-cols-4
            gap-8
            "
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="
                rounded-3xl
                bg-white dark:bg-white/[0.05]
                border
                border-gray-200 dark:border-white/10
                backdrop-blur-xl
                p-8
                text-center
                "
              >
                <div
                  className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-gradient-to-r
                  from-purple-600
                  to-pink-500
                  flex
                  items-center
                  justify-center
                  mx-auto
                  mb-6
                  "
                >
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {benefit.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
            }}
            className="text-center mb-16"
          >
            <h2
              className="
              text-4xl
              md:text-5xl
              font-black
              mb-6
              "
            >
              Volunteer Opportunities
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {opportunities.map(
              (opportunity, index) => (
                <motion.div
                  key={opportunity.title}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="
                  rounded-3xl
                  bg-white dark:bg-white/[0.05]
                  border
                  border-gray-200 dark:border-white/10
                  backdrop-blur-xl
                  p-8
                  "
                >
                  <div className="flex items-start justify-between mb-5">
                    <h3 className="text-2xl font-bold">
                      {opportunity.title}
                    </h3>

                    <span
                      className="
                      px-3
                      py-1
                      rounded-full
                      text-sm
                      bg-gray-200 dark:bg-white/10
                      text-gray-700 dark:text-gray-300
                      "
                    >
                      {opportunity.commitment}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {opportunity.description}
                  </p>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="pb-28">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
            }}
            className="text-center mb-12"
          >
            <h2
              className="
              text-4xl
              md:text-5xl
              font-black
              mb-6
              "
            >
              Volunteer Application
            </h2>

            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Our team will contact you after
              reviewing your details.
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
            }}
            className="
            rounded-[36px]
            border
           border-gray-200 dark:border-white/10 
          bg-white dark:bg-white/[0.05]  
            backdrop-blur-2xl
            p-8
            md:p-12
            "
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                    <User className="w-5 h-5 text-purple-400" />
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                   className="
w-full
px-4
py-3
rounded-2xl
bg-gray-100
dark:bg-white/5
border
border-gray-300
dark:border-white/10
text-gray-900
dark:text-white
outline-none
focus:border-purple-500
"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                    <Mail className="w-5 h-5 text-purple-400" />
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                   className="
w-full
px-4
py-3
rounded-2xl
bg-gray-100
dark:bg-white/5
border
border-gray-300
dark:border-white/10
text-gray-900
dark:text-white
outline-none
focus:border-purple-500
"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                    <Phone className="w-5 h-5 text-purple-400" />
                    Phone Number
                  </label>

                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    className="
w-full
px-4
py-3
rounded-2xl
bg-gray-100
dark:bg-white/5
border
border-gray-300
dark:border-white/10
text-gray-900
dark:text-white
outline-none
focus:border-purple-500
"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                    <MapPin className="w-5 h-5 text-purple-400" />
                    Location
                  </label>

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Your city"
                    className="
w-full
px-4
py-3
rounded-2xl
bg-gray-100
dark:bg-white/5
border
border-gray-300
dark:border-white/10
text-gray-900
dark:text-white
outline-none
focus:border-purple-500
"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                  <Briefcase className="w-5 h-5 text-purple-400" />
                  Area of Interest
                </label>

                <select
  name="interest"
  value={formData.interest}
  onChange={handleChange}
  required
 className="
w-full
px-4
py-3
rounded-2xl
bg-gray-100
dark:bg-white/5
border
border-gray-300
dark:border-white/10
text-gray-900
dark:text-white
outline-none
focus:border-purple-500
"
>
  <option
    value=""
    className="bg-white text-black dark:bg-black dark:text-white"
  >
    Select an option
  </option>

  <option
    value="mentor"
    className="bg-white text-black dark:bg-black dark:text-white"
  >
    Student Mentor
  </option>

  <option
    value="event"
    className="bg-white text-black dark:bg-black dark:text-white"
  >
    Event Volunteer
  </option>

  <option
    value="content"
    className="bg-white text-black dark:bg-black dark:text-white"
  >
    Content & Social Media
  </option>

  <option
    value="community"
    className="bg-white text-black dark:bg-black dark:text-white"
  >
    Community Support
  </option>
</select>
              </div>

              <div>
                <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                  <MessageSquare className="w-5 h-5 text-purple-400" />
                  Tell us about yourself
                </label>

                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share a little about yourself and why you'd like to volunteer."
                 className="
w-full
px-4
py-3
rounded-2xl
bg-gray-100
dark:bg-white/5
border
border-gray-300
dark:border-white/10
text-gray-900
dark:text-white
outline-none
focus:border-purple-500
"
                />
              </div>

              <button
                type="submit"
                className="
                w-full
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-purple-600
                via-pink-500
                to-orange-500
                font-semibold
                flex
                items-center
                justify-center
                gap-3
                hover:opacity-90
                transition-all
                "
              >
                {formSubmitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />

                    Application Sent
                  </>
                ) : (
                  <>
                    Send Application

                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <AnimatePresence>
              {formSubmitted && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: -10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -10,
                  }}
                  className="
                  mt-6
                  p-4
                  rounded-2xl
                  bg-green-500/10
                  border
                  border-green-500/20
                  text-green-300
                  text-center
                  "
                >
                  Thank you for reaching out.
                  Our team will contact you soon.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-28">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
            }}
            className="text-center mb-12"
          >
            <h2
              className="
              text-4xl
              md:text-5xl
              font-black
              mb-6
              "
            >
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                className="
                rounded-2xl
                border
                border-gray-200 dark:border-white/10
                bg-white dark:bg-white/[0.05]
                overflow-hidden
                "
              >
                <button
                  onClick={() =>
                    setOpenFaq(
                      openFaq === index
                        ? null
                        : index
                    )
                  }
                  className="
                  w-full
                  px-6
                  py-5
                  flex
                  items-center
                  justify-between
                  text-left
                  "
                >
                  <span className="font-semibold pr-5">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      openFaq === index
                        ? 'rotate-180'
                        : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}