import { motion } from 'framer-motion';
import { Camera, Users, Calendar, Image, Video, Palette, Award, Sparkles } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const services = [
  {
    icon: Camera,
    title: "Professional Photography",
    description: "Capturing life's precious moments with artistic vision and technical excellence",
    accent: "from-purple-500 to-blue-500"
  },
  {
    icon: Video,
    title: "Videography",
    description: "Cinematic storytelling that brings your special moments to life",
    accent: "from-blue-500 to-cyan-500"
  },
  {
    icon: Users,
    title: "Portrait Sessions",
    description: "Personalized portrait sessions that capture the essence of your personality",
    accent: "from-emerald-500 to-green-500"
  },
  {
    icon: Calendar,
    title: "Event Coverage",
    description: "Comprehensive coverage for weddings, corporate events, and special occasions",
    accent: "from-orange-500 to-yellow-500"
  },
  {
    icon: Image,
    title: "Photo Editing",
    description: "Professional retouching and color grading to perfect every image",
    accent: "from-red-500 to-pink-500"
  },
  {
    icon: Palette,
    title: "Art Direction",
    description: "Creative direction to bring your vision to life with stunning results",
    accent: "from-violet-500 to-purple-500"
  },
  {
    icon: Award,
    title: "Commercial Work",
    description: "High-end commercial photography for brands and businesses",
    accent: "from-cyan-500 to-blue-500"
  },
  {
    icon: Sparkles,
    title: "Special Effects",
    description: "Creative effects and compositing for unique artistic expressions",
    accent: "from-pink-500 to-rose-500"
  }
];

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-32 bg-black" id="services">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white mb-6">Our Services</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Elevate your vision with our comprehensive range of professional photography services
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl bg-white/5 p-8 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              <div className="relative z-10">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}