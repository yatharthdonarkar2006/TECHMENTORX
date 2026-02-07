import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Check, ChevronRight, Activity, Users, Video, Calendar, Trophy, Lock } from 'lucide-react';
import Chatbot from '../components/Chatbot';

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gray-50 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white opacity-80"></div>
          {/* Subtle animated background shapes */}
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-20 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"
          ></motion.div>
          <motion.div
            animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-20 left-20 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-20"
          ></motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="mt-12"
          >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-blue-600">AI-Driven Neuroplasticity</span>{' '}
              <span className="text-black">Based Speech & Therapy Platform for Children</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              Gamified rehab exercises with tele-physio guidance. Experience the future of rehabilitation with AI-powered tracking and personalized care.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Start Free Trial
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <button
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-full text-blue-700 bg-blue-100 hover:bg-blue-200 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                <Play className="mr-2 h-5 w-5 fill-current" />
                Watch Video
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Media Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative rounded-2xl overflow-hidden shadow-xl aspect-video bg-gray-200 group"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-gray-500 font-medium">Patient Exercises Demo</p>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Play className="h-12 w-12 text-white fill-current" />
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative rounded-2xl overflow-hidden shadow-xl aspect-video bg-gray-200 group"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-gray-500 font-medium">Gamification Preview</p>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                 <Play className="h-12 w-12 text-white fill-current" />
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative rounded-2xl overflow-hidden shadow-xl aspect-video bg-gray-200 group"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-gray-500 font-medium">Motion Tracking AI</p>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                 <Play className="h-12 w-12 text-white fill-current" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why TeleRehabX Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why AI-Driven Neuroplasticity-Based Speech & Therapy Platform for Children?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We combine cutting-edge technology with expert care to deliver the best rehabilitation experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Activity, title: "AI-Driven Neuroplasticity", desc: "Adaptive therapy that strengthens neural pathways for children." },
              { icon: Activity, title: "AI Motion Tracking", desc: "Real-time feedback on your exercise form using advanced computer vision." },
              { icon: Trophy, title: "Gamified Exercises", desc: "Turn boring rehab routines into engaging games to stay motivated." },
              { icon: Users, title: "Personalized Plans", desc: "Therapy plans tailored specifically to your recovery needs." },
              { icon: Video, title: "Remote Monitoring", desc: "Therapists track your progress and adjust plans remotely." },
              { icon: Calendar, title: "Progress Dashboards", desc: "Visualize your recovery journey with detailed analytics." },
              { icon: Lock, title: "Secure Consultations", desc: "HIPAA-compliant video calls with your physiotherapist." }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-10 md:p-16 text-white flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Benefits for Subscribers</h2>
                <ul className="space-y-4">
                  {[
                    "Therapy from the comfort of your home",
                    "Motivational gamification to keep you going",
                    "Detailed progress reports and analytics",
                    "Access to expert certified therapists",
                    "Safe, guided exercises with AI correction"
                  ].map((benefit, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center text-lg"
                    >
                      <div className="mr-4 bg-blue-500 rounded-full p-1">
                        <Check className="h-4 w-4" />
                      </div>
                      {benefit}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-10">
                  <Link to="/register" className="inline-block bg-white text-blue-600 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition shadow-lg">
                    Get Started Today
                  </Link>
                </div>
              </div>
              <div className="relative h-64 lg:h-auto bg-blue-700">
                 {/* Placeholder for an image */}
                 <div className="absolute inset-0 flex items-center justify-center text-blue-300 opacity-50">
                    <Activity className="h-32 w-32" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community / Newsletter Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Community</h2>
            <p className="text-gray-600 mb-8">
              Get updates on the latest features, versions, and health tips.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-full border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition shadow-lg"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Therapist Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">Are you a Certified Therapist?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join our network to manage patients, track progress with AI, and grow your practice.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/register?role=therapist"
                className="px-8 py-3 bg-white text-blue-900 rounded-full font-medium hover:bg-blue-50 transition-colors shadow-lg"
              >
                Join as Therapist
              </Link>
              <Link
                to="/login"
                className="px-8 py-3 border-2 border-white text-white rounded-full font-medium hover:bg-blue-800 transition-colors"
              >
                Therapist Login
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};

export default LandingPage;
