import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock } from 'lucide-react';
import { Button } from './ui/button';

const eventDetails = {
  date: 'Sunday, January 26th, 2025',
  time: '10:00 - 14:00 WIB',
  venue: 'Hotel Mulia Senayan',
  address: 'Jl. Asia Afrika Pintu IX, Gelora',
  city: 'Jakarta Pusat, 10270',
  mapUrl: 'https://goo.gl/maps/9PzVxQpRKhQHkVzL6',
  image: 'https://images.unsplash.com/photo-1616059214795-96778fb58dae?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJhbGxyb29tJTIwamFrYXJ0YSUyMGludGVyaW9yfGVufDB8fHx8MTc3Mjk0MDcyNnww&ixlib=rb-4.1.0&q=85',
};

const LocationCard = () => {
  return (
    <section 
      className="section-wrapper py-20 md:py-32 px-6"
      data-testid="location-section"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-serif-accent text-xs tracking-[0.3em] text-[#D4AF37] uppercase mb-4">
            Mark Your Calendar
          </p>
          <h2 className="font-serif-heading text-3xl md:text-5xl text-[#8B0000]">
            When & Where
          </h2>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Decorative Frame */}
          <div className="absolute -inset-3 md:-inset-4 border border-[#D4AF37] opacity-30 pointer-events-none" />
          
          <div className="bg-white/80 backdrop-blur-sm border border-[#D4AF37]/20 overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Image */}
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img
                  src={eventDetails.image}
                  alt={eventDetails.venue}
                  className="w-full h-full object-cover"
                  data-testid="venue-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:bg-gradient-to-r" />
              </div>

              {/* Details */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                {/* Date */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-start gap-4 mb-6"
                >
                  <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-[#8B0000]" />
                  </div>
                  <div>
                    <p className="font-serif-accent text-xs tracking-wider text-[#D4AF37] uppercase mb-1">
                      Date
                    </p>
                    <p className="font-serif-heading text-lg md:text-xl text-[#2D2D2D]" data-testid="event-date">
                      {eventDetails.date}
                    </p>
                  </div>
                </motion.div>

                {/* Time */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-start gap-4 mb-6"
                >
                  <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-[#8B0000]" />
                  </div>
                  <div>
                    <p className="font-serif-accent text-xs tracking-wider text-[#D4AF37] uppercase mb-1">
                      Time
                    </p>
                    <p className="font-serif-heading text-lg md:text-xl text-[#2D2D2D]" data-testid="event-time">
                      {eventDetails.time}
                    </p>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex items-start gap-4 mb-8"
                >
                  <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#8B0000]" />
                  </div>
                  <div>
                    <p className="font-serif-accent text-xs tracking-wider text-[#D4AF37] uppercase mb-1">
                      Venue
                    </p>
                    <p className="font-serif-heading text-lg md:text-xl text-[#2D2D2D] mb-1" data-testid="venue-name">
                      {eventDetails.venue}
                    </p>
                    <p className="font-sans text-sm text-[#5A5A5A]">
                      {eventDetails.address}
                    </p>
                    <p className="font-sans text-sm text-[#5A5A5A]">
                      {eventDetails.city}
                    </p>
                  </div>
                </motion.div>

                {/* Map Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <Button
                    asChild
                    className="bg-[#8B0000] hover:bg-[#6B0000] text-white font-serif-accent text-xs tracking-[0.15em] uppercase py-6 px-8 transition-all duration-300"
                    data-testid="view-map-btn"
                  >
                    <a href={eventDetails.mapUrl} target="_blank" rel="noopener noreferrer">
                      <MapPin className="w-4 h-4 mr-2" />
                      View on Maps
                    </a>
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LocationCard;
