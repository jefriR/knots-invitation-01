import { motion } from 'framer-motion';

const coupleData = {
  groom: {
    name: 'Kevin Wijaya',
    role: 'The Groom',
    title: 'First Son of',
    parents: {
      father: 'Mr. William Wijaya',
      mother: 'Mrs. Linda Hartono',
    },
    bio: 'A passionate entrepreneur with a love for traditional values and modern vision.',
    image: 'https://images.unsplash.com/photo-1612013911628-5fc53c51341d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdlZGRpbmclMjBjb3VwbGUlMjByb21hbnRpYyUyMHBvcnRyYWl0JTIwbWluaW1hbGlzdHxlbnwwfHx8fDE3NzI5NDA3MjR8MA&ixlib=rb-4.1.0&q=85',
  },
  bride: {
    name: 'Michelle Tanaka',
    role: 'The Bride',
    title: 'Second Daughter of',
    parents: {
      father: 'Mr. David Tanaka',
      mother: 'Mrs. Christina Liem',
    },
    bio: 'A creative soul who believes in the beauty of cultural traditions and timeless love.',
    image: 'https://images.unsplash.com/photo-1596744744451-5bf15b283026?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHw0fHxhc2lhbiUyMHdlZGRpbmclMjBjb3VwbGUlMjByb21hbnRpYyUyMHBvcnRyYWl0JTIwbWluaW1hbGlzdHxlbnwwfHx8fDE3NzI5NDA3MjR8MA&ixlib=rb-4.1.0&q=85',
  },
};

const CoupleCard = ({ data, direction }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: direction === 'left' ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="couple-card flex flex-col items-center text-center"
    >
      {/* Image with decorative frame */}
      <div className="relative mb-8">
        <div className="absolute -inset-4 border border-[#D4AF37] opacity-40" />
        <div className="absolute -inset-2 border border-[#D4AF37] opacity-60" />
        <img
          src={data.image}
          alt={data.name}
          className="couple-image rounded-sm"
          data-testid={`couple-image-${data.role.toLowerCase().replace(' ', '-')}`}
        />
      </div>

      {/* Role Label */}
      <p className="font-serif-accent text-xs tracking-[0.3em] text-[#D4AF37] uppercase mb-3">
        {data.role}
      </p>

      {/* Name */}
      <h3 
        className="font-serif-heading text-3xl md:text-4xl text-[#8B0000] mb-4"
        data-testid={`couple-name-${data.role.toLowerCase().replace(' ', '-')}`}
      >
        {data.name}
      </h3>

      {/* Decorative Divider */}
      <div className="w-12 h-px bg-[#D4AF37] mb-4" />

      {/* Parents */}
      <p className="font-sans text-sm text-[#5A5A5A] mb-2">{data.title}</p>
      <p className="font-sans text-base text-[#2D2D2D] mb-1">{data.parents.father}</p>
      <p className="font-sans text-sm text-[#5A5A5A] mb-1">&</p>
      <p className="font-sans text-base text-[#2D2D2D] mb-4">{data.parents.mother}</p>

      {/* Bio */}
      <p className="font-sans text-sm text-[#5A5A5A] italic max-w-xs leading-relaxed">
        "{data.bio}"
      </p>
    </motion.div>
  );
};

const CoupleSection = () => {
  return (
    <section 
      className="section-wrapper py-20 md:py-32 px-6"
      data-testid="couple-section"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-serif-accent text-xs tracking-[0.3em] text-[#D4AF37] uppercase mb-4">
            The Couple
          </p>
          <h2 className="font-serif-heading text-3xl md:text-5xl text-[#8B0000]">
            Two Hearts, One Journey
          </h2>
        </motion.div>

        {/* Couple Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <CoupleCard data={coupleData.groom} direction="left" />
          
          {/* Center Symbol - Only visible on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <span className="double-happiness text-4xl text-[#D4AF37] opacity-30">
              囍
            </span>
          </motion.div>
          
          <CoupleCard data={coupleData.bride} direction="right" />
        </div>

        {/* Mobile Center Symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:hidden flex justify-center mt-8"
        >
          <span className="double-happiness text-5xl text-[#D4AF37] opacity-50">
            囍
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default CoupleSection;
