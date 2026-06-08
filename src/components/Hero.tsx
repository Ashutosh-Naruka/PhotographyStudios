import { motion } from 'framer-motion';
import { Camera, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />
      
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.7 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative z-20 text-center text-white max-w-5xl px-4">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex items-center justify-center mb-6"
        >
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
          >
            <Camera className="w-16 h-16 mr-4" />
          </motion.div>
          <h1 className="text-6xl md:text-7xl font-bold tracking-tighter">
            <span className="text-white">Lens</span>
            <span className="text-white/80">&</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Light</span>
          </h1>
        </motion.div>
        
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-white/90 leading-relaxed"
        >
          Transforming fleeting moments into timeless masterpieces through the artistry of professional photography
        </motion.p>
        
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="space-x-6"
        >
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.95)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-10 py-4 rounded-full font-semibold text-lg shadow-lg transition-colors"
          >
            Book a Session
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-black/30 text-white px-10 py-4 rounded-full font-semibold text-lg border-2 border-white/30 backdrop-blur-sm transition-colors"
          >
            View Portfolio
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 cursor-pointer"
        onClick={scrollToServices}
      >
        <ChevronDown className="w-10 h-10 text-white/70" />
      </motion.div>
    </div>
  );
}