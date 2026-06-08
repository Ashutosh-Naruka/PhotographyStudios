import { motion } from 'framer-motion';
import Masonry from 'react-masonry-css';
import { useInView } from 'react-intersection-observer';

const images = [
  {
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80",
    category: "Wedding",
    title: "Eternal Moments"
  },
  {
    url: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80",
    category: "Portrait",
    title: "Soul Captured"
  },
  {
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80",
    category: "Fashion",
    title: "Style & Grace"
  },
  {
    url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80",
    category: "Event",
    title: "Celebration of Life"
  },
  {
    url: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80",
    category: "Nature",
    title: "Natural Beauty"
  },
  {
    url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80",
    category: "Wedding",
    title: "Love Stories"
  },
  {
    url: "https://images.unsplash.com/photo-1581591524425-c7e0978865fc?auto=format&fit=crop&q=80",
    category: "Portrait",
    title: "Urban Style"
  },
  {
    url: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?auto=format&fit=crop&q=80",
    category: "Event",
    title: "Corporate Excellence"
  }
];

export default function Gallery() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="py-32 bg-gradient-to-b from-black to-gray-900" id="gallery">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white mb-6">Our Portfolio</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A curated collection of our finest work, showcasing the art of visual storytelling
          </p>
        </motion.div>

        <div ref={ref}>
          <Masonry
            breakpointCols={{
              default: 3,
              1100: 3,
              700: 2,
              500: 1
            }}
            className="flex -ml-4 w-auto"
            columnClassName="pl-4"
          >
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="mb-4 relative group overflow-hidden rounded-2xl"
              >
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  src={image.url}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full rounded-2xl"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col items-center justify-end p-8 text-center"
                >
                  <h3 className="text-2xl font-bold text-white mb-2">{image.title}</h3>
                  <span className="text-white/80 text-lg">{image.category}</span>
                </motion.div>
              </motion.div>
            ))}
          </Masonry>
        </div>
      </div>
    </section>
  );
}