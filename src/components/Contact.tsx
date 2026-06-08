import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Contact() {
  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" }
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-gray-900 to-black" id="contact">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-white mb-6">Get in Touch</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Let's create something beautiful together. Reach out to discuss your vision
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-12">
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center space-x-6 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-2">Phone</h3>
                  <p className="text-gray-400 text-lg">+1 (555) 123-4567</p>
                </div>
              </motion.div>
              
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center space-x-6 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-2">Email</h3>
                  <p className="text-gray-400 text-lg">contact@lens-and-light.com</p>
                </div>
              </motion.div>
              
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center space-x-6 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-2">Studio Location</h3>
                  <p className="text-gray-400 text-lg">123 Photography Lane, Creative District</p>
                </div>
              </motion.div>

              <div className="flex items-center space-x-6 pt-6">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    <social.icon className="w-6 h-6 text-white" />
                  </motion.a>
                ))}
              </div>
            </div>
            
            <form className="space-y-6">
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 rounded-xl bg-white/5 text-white border border-white/10 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors"
                />
              </motion.div>
              
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-6 py-4 rounded-xl bg-white/5 text-white border border-white/10 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors"
                />
              </motion.div>
              
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <textarea
                  placeholder="Your Message"
                  rows={6}
                  className="w-full px-6 py-4 rounded-xl bg-white/5 text-white border border-white/10 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors resize-none"
                ></textarea>
              </motion.div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-white to-gray-200 text-black py-4 px-8 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
              >
                Send Message
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}