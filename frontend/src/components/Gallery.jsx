import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1768900045998-b40abc275c15?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwzfHxhc2lhbiUyMHdlZGRpbmclMjBjb3VwbGUlMjByb21hbnRpYyUyMHBvcnRyYWl0JTIwbWluaW1hbGlzdHxlbnwwfHx8fDE3NzI5NDA3MjR8MA&ixlib=rb-4.1.0&q=85',
    alt: 'Couple portrait 1',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1572838503179-886b8fc2153d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwyfHxhc2lhbiUyMHdlZGRpbmclMjBjb3VwbGUlMjByb21hbnRpYyUyMHBvcnRyYWl0JTIwbWluaW1hbGlzdHxlbnwwfHx8fDE3NzI5NDA3MjR8MA&ixlib=rb-4.1.0&q=85',
    alt: 'Couple portrait 2',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1607117882318-31615fb02667?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHw0fHxjaGluZXNlJTIwdGVhJTIwY2VyZW1vbnklMjBzZXQlMjBwb3JjZWxhaW4lMjByZWQlMjBnb2xkfGVufDB8fHx8MTc3Mjk0MDcyNXww&ixlib=rb-4.1.0&q=85',
    alt: 'Tea ceremony',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1679452233805-63d3d707fac4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxjaGluZXNlJTIwd2VkZGluZyUyMGRvdWJsZSUyMGhhcHBpbmVzcyUyMHN5bWJvbCUyMGdvbGQlMjByZWR8ZW58MHx8fHwxNzcyOTQwNzIyfDA&ixlib=rb-4.1.0&q=85',
    alt: 'Traditional decorations',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1610335973752-246454a01c24?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwdGVhJTIwY2VyZW1vbnklMjBzZXQlMjBwb3JjZWxhaW4lMjByZWQlMjBnb2xkfGVufDB8fHx8MTc3Mjk0MDcyNXww&ixlib=rb-4.1.0&q=85',
    alt: 'Tea set',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1631359062396-9356c6fc97e8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwd2VkZGluZyUyMGRvdWJsZSUyMGhhcHBpbmVzcyUyMHN5bWJvbCUyMGdvbGQlMjByZWR8ZW58MHx8fHwxNzcyOTQwNzIyfDA&ixlib=rb-4.1.0&q=85',
    alt: 'Double happiness',
  },
];

const ParallaxImage = ({ src, alt, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Different parallax speeds for variety
  const speeds = [-30, -20, -40, -25, -35, -15];
  const y = useTransform(scrollYProgress, [0, 1], [0, speeds[index % speeds.length]]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="gallery-item group"
      data-testid={`gallery-item-${index + 1}`}
    >
      <motion.div style={{ y }} className="w-full h-full">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>
      
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-[#8B0000]/0 group-hover:bg-[#8B0000]/20 transition-colors duration-300" />
      
      {/* Corner Accents on Hover */}
      <div className="absolute top-2 left-2 w-6 h-6 border-l border-t border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-2 right-2 w-6 h-6 border-r border-b border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
};

const Gallery = () => {
  return (
    <section 
      className="section-wrapper py-20 md:py-32 px-6 bg-white/30"
      data-testid="gallery-section"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-serif-accent text-xs tracking-[0.3em] text-[#D4AF37] uppercase mb-4">
            Our Moments
          </p>
          <h2 className="font-serif-heading text-3xl md:text-5xl text-[#8B0000] mb-4">
            Gallery
          </h2>
          <p className="font-sans text-[#5A5A5A] max-w-md mx-auto">
            Capturing the precious moments of our journey together
          </p>
        </motion.div>

        {/* Masonry Gallery */}
        <div className="gallery-masonry">
          {galleryImages.map((image, index) => (
            <ParallaxImage
              key={image.id}
              src={image.src}
              alt={image.alt}
              index={index}
            />
          ))}
        </div>

        {/* Decorative Element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mt-12"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="double-happiness text-2xl text-[#D4AF37] opacity-60">囍</span>
            <div className="w-12 h-px bg-[#D4AF37]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
