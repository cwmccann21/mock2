import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Star } from "lucide-react";
import type { Easing } from "framer-motion";

import heroImg1 from "@/assets/salon-hero-1.webp";
import heroImg2 from "@/assets/salon-hero-2.webp";
import heroImg3 from "@/assets/salon-hero-3.webp";
import serviceBraids from "@/assets/service-braids.webp";
import serviceHaircare from "@/assets/service-haircare.webp";
import serviceLocs from "@/assets/service-locs.webp";
import serviceRemoval from "@/assets/service-removal.webp";
import serviceKnotless from "@/assets/service-knotless.webp";
import serviceBraiding from "@/assets/service-braiding.webp";
import gallery1 from "@/assets/gallery-1.webp";
import gallery2 from "@/assets/gallery-2.webp";
import gallery3 from "@/assets/gallery-3.webp";

const BOOKING_URL = "https://beauty-bar-salon-and-spa.zoca.com/";

const easeOut: Easing = [0, 0, 0.2, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: easeOut },
  }),
};

const services = [
  { img: serviceBraids, title: "Braid Styling", desc: "Enhance your look with stunning and intricate braid styles.", link: `${BOOKING_URL}services#services-braid-styling` },
  { img: serviceHaircare, title: "Hair Care", desc: "Nourish and revitalize your hair with our specialized care treatments.", link: `${BOOKING_URL}services#services-hair-care` },
  { img: serviceLocs, title: "Loc Maintenance", desc: "Expert loc maintenance to keep your dreadlocks healthy and looking their best.", link: `${BOOKING_URL}services#services-loc-maintenance` },
  { img: serviceRemoval, title: "Hair Removal", desc: "Effortlessly remove unwanted hair for a clean and polished look.", link: `${BOOKING_URL}services#services-hair-removal` },
  { img: serviceKnotless, title: "Knotless Braids", desc: "Seamless, lightweight knotless braids that look absolutely flawless.", link: `${BOOKING_URL}services#services-knotless` },
  { img: serviceBraiding, title: "Hair Braiding", desc: "Embrace unique and trendy hairstyles with our professional braiding.", link: `${BOOKING_URL}services#services-hair-braiding` },
];

const reviews = [
  { name: "Quick Silver", date: "Sep 2025", text: "Not only is Jaklin and her crew kind, upfront, and professional, her salon is clean and well-kept. My hair was beautifully done in record time and at the price clearly stated." },
  { name: "Ana B.", date: "Sep 2025", text: "Amazing! My daughter is so happy and her hair came out beautiful!" },
  { name: "Elle James", date: "Apr 2025", text: "I had a wonderful experience at the Beauty Bar. I got small/medium boho braids and Fatima did an excellent job! The salon is clean, welcoming and professional." },
  { name: "Tanya Croskery", date: "Apr 2025", text: "Best hair salon in Buffalo. Very professional and clean. Absolutely love my hair!! Thank you so much for such amazing experience." },
  { name: "Collette Punch", date: "Mar 2025", text: "Jaklin did an excellent job braiding my daughter's hair. She's very friendly, and did her hair within reasonable time. I would highly recommend the beauty spa." },
  { name: "Sophia Davis", date: "Mar 2024", text: "The Beauty Bar Salon services are reasonably priced and they never disappoint me. The braids are always on point and very neat." },
];

const hours = [
  { day: "Monday", time: "9:00 AM – 10:00 PM" },
  { day: "Tuesday", time: "9:00 AM – 10:00 PM" },
  { day: "Wednesday", time: "9:00 AM – 10:00 PM" },
  { day: "Thursday", time: "9:00 AM – 10:00 PM" },
  { day: "Friday", time: "9:00 AM – 10:00 PM" },
  { day: "Saturday", time: "9:00 AM – 10:00 PM" },
  { day: "Sunday", time: "9:00 AM – 10:00 PM" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <span className="font-display text-xl text-gold tracking-wider">The Beauty Bar</span>
          <div className="hidden md:flex items-center gap-8 text-sm font-body tracking-wider">
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">Services</a>
            <a href="#gallery" className="text-muted-foreground hover:text-foreground transition-colors">Gallery</a>
            <a href="#reviews" className="text-muted-foreground hover:text-foreground transition-colors">Reviews</a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="hero" size="sm">Book Now</Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <div className="grid grid-cols-3 grid-rows-2 h-full w-full gap-1">
            <div className="overflow-hidden"><img src={heroImg1} alt="" className="w-full h-full object-cover" /></div>
            <div className="overflow-hidden"><img src={heroImg2} alt="" className="w-full h-full object-cover" /></div>
            <div className="overflow-hidden"><img src={gallery1} alt="" className="w-full h-full object-cover" /></div>
            <div className="overflow-hidden"><img src={heroImg3} alt="" className="w-full h-full object-cover" /></div>
            <div className="overflow-hidden"><img src={gallery2} alt="" className="w-full h-full object-cover" /></div>
            <div className="overflow-hidden"><img src={gallery3} alt="" className="w-full h-full object-cover" /></div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40" />
        </div>

        <div className="relative z-10 container mx-auto px-6 py-32">
          <div className="max-w-2xl">
            <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-6">
              The Beauty Bar Salon & Spa · Buffalo, NY
            </motion.p>

            <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}
              className="font-display text-5xl md:text-7xl font-bold leading-tight mb-4">
              Where Every Look{" "}
              <span className="text-gold-gradient">Turns Heads.</span>
            </motion.h1>

            <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className="font-display text-xl md:text-2xl italic text-gold-light/80 mb-8">
              Bold styles. Effortless confidence. Exceptional hair.
            </motion.p>

            <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={3}
              className="text-muted-foreground leading-relaxed max-w-lg mb-10 text-base">
              Step into a world where beauty meets bold expression. At Beauty Bar Salon & Spa, we don't just cut and style — we craft looks that reflect who you are and who you want to be. From precision cuts to vibrant color, expert hands transform your hair into your best accessory. Good hair isn't an accident… it's an appointment with us.
            </motion.p>

            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}
              className="flex flex-col sm:flex-row gap-4">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="hero" size="lg" className="text-base px-10 py-6">
                  Book Your Transformation
                </Button>
              </a>
              <a href="#services">
                <Button variant="hero-outline" size="lg" className="text-base px-10 py-6">
                  View Our Services
                </Button>
              </a>
            </motion.div>

            <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={5}
              className="mt-6 text-gold/60 text-sm tracking-wide">
              ✦ Walk-ins Welcome · No Deposit or Appointment Needed ✦
            </motion.p>
          </div>
        </div>
      </section>

      {/* Tagline Divider */}
      <section className="py-16 border-y border-border bg-card">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
          className="text-center font-display text-2xl md:text-3xl italic text-gold-light/70 tracking-wide">
          Live the life your hair deserves.
        </motion.p>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-body">What We Do</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Our Services</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.a
                key={service.title}
                href={service.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group bg-card border border-border rounded-lg overflow-hidden hover:border-gold/30 transition-all duration-300 hover:shadow-gold"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href={`${BOOKING_URL}services`} target="_blank" rel="noopener noreferrer">
              <Button variant="hero-outline" size="lg">View All Services</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-body">Our Work</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Gallery</h2>
            <p className="text-muted-foreground mt-4">See our work come to life</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[heroImg2, heroImg3, gallery1, gallery2, gallery3, heroImg1].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="aspect-square overflow-hidden rounded-lg"
              >
                <img src={img} alt={`Gallery image ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href={`${BOOKING_URL}gallery`} target="_blank" rel="noopener noreferrer">
              <Button variant="hero-outline" size="lg">View Full Gallery</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-body">Testimonials</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">What Our Clients Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-card border border-border rounded-lg p-6 hover:border-gold/20 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-secondary-foreground text-sm leading-relaxed mb-4 italic">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-display font-bold text-sm">
                    {review.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Info Section */}
      <section id="contact" className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-body">Find Us</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Visit Us</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Address */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 text-gold mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">Address</h3>
              <a href="https://maps.google.com/maps?cid=9334339805954974009" target="_blank" rel="noopener noreferrer"
                className="text-muted-foreground text-sm hover:text-gold transition-colors">
                73 Grant St<br />Buffalo, NY 14213
              </a>
            </div>

            {/* Phone */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 text-gold mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">Phone</h3>
              <a href="tel:+17162481203" className="text-muted-foreground text-sm hover:text-gold transition-colors">
                (716) 248-1203
              </a>
            </div>

            {/* Hours */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 text-gold mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">Hours</h3>
              <div className="text-muted-foreground text-sm space-y-1">
                {hours.map(h => (
                  <div key={h.day} className="flex justify-between gap-4 text-xs">
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              Ready for Your <span className="text-gold-gradient">Transformation?</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-10">
              Your best hair is just one appointment away. Walk-ins are welcome — no deposit needed.
            </p>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="hero" size="lg" className="text-base px-12 py-6">
                Book Your Appointment
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-border bg-card">
        <div className="container mx-auto px-6 text-center">
          <p className="font-display text-gold text-lg tracking-wider mb-2">The Beauty Bar Salon & Spa</p>
          <p className="text-muted-foreground text-sm mb-1">73 Grant St, Buffalo, NY 14213 · (716) 248-1203</p>
          <p className="text-muted-foreground text-xs">Where every look turns heads.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
