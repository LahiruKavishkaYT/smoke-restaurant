import { useState, useEffect, useMemo } from 'react';
import Vapi from '@vapi-ai/web';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame,
  Mic,
  Instagram,
  Facebook,
  Twitter,
  Star,
  Clock,
  MapPin,
  Phone,
  ChevronRight,
  Menu as MenuIcon, 
  X,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Story', href: '#story' },
    { name: 'Menu', href: '#menu' },
    { name: 'Specials', href: '#specials' },
    { name: 'Book a Table', href: '#book' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-cream/95 backdrop-blur-sm border-b border-saddle/10 py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <Flame className="w-8 h-8 text-ember fill-ember group-hover:scale-110 transition-transform" />
          <span className="font-playfair text-2xl font-bold tracking-tight text-charcoal">
            Stack <span className="text-ember">&</span> Smoke
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="font-oswald uppercase text-sm tracking-widest text-charcoal/80 hover:text-ember transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#menu" 
            className="bg-ember text-white px-6 py-2.5 rounded-sm font-oswald uppercase text-sm tracking-widest hover:bg-ember/90 transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-charcoal p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-cream border-b border-saddle/10 absolute top-full left-0 right-0 py-6 px-4 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="font-oswald uppercase text-lg tracking-widest text-charcoal py-2 border-b border-saddle/5"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#menu" 
                className="bg-ember text-white px-6 py-4 rounded-sm font-oswald uppercase text-center tracking-widest mt-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1600" 
          alt="Juicy Burger" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-charcoal/50 backdrop-brightness-75"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-oswald uppercase tracking-[0.3em] text-sm mb-6 text-amber-smoke font-semibold"
        >
          Family-Owned · Austin, TX Since 2011
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-playfair italic text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight"
        >
          Where Every Bite Feels Like Home
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg md:text-xl font-lato text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Hand-smashed patties. House-smoked bacon. Real American flavor.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#menu" className="w-full sm:w-auto bg-ember text-white px-10 py-4 rounded-sm font-oswald uppercase tracking-widest hover:bg-ember/90 transition-all shadow-xl hover:shadow-ember/20 active:scale-95">
            See Our Menu
          </a>
          <a href="#book" className="w-full sm:w-auto border-2 border-white text-white px-10 py-4 rounded-sm font-oswald uppercase tracking-widest hover:bg-white hover:text-charcoal transition-all active:scale-95">
            Book a Table
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const OurStory = () => {
  return (
    <section id="story" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=800" 
                alt="Burger Prep" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-ember p-8 text-white hidden lg:block shadow-xl">
              <p className="font-playfair italic text-3xl">Est. 2011</p>
              <p className="font-oswald uppercase tracking-widest text-sm opacity-80">Calloway Family</p>
            </div>
          </div>
          
          <div>
            <p className="font-oswald uppercase tracking-widest text-ember font-bold mb-4">Our Heritage</p>
            <h2 className="text-4xl md:text-5xl font-playfair mb-8 leading-tight">
              Born From a Backyard, Built for the Neighborhood
            </h2>
            <div className="space-y-6 text-charcoal/80 text-lg leading-relaxed font-lato">
              <p>
                It started in 2011 with a beat-up charcoal grill and a Calloway family secret: patience. Low heat, quality beef, and the belief that a great burger doesn't need a shortcut.
              </p>
              <p>
                Thirteen years later, Stack & Smoke is still family-run, still hand-smashing every patty, and still feeding the same Austin families we started with. We're not trying to reinvent the wheel—just making sure it's the best damn wheel you've ever tasted.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12 pt-12 border-t border-saddle/10">
              <div className="text-center sm:text-left">
                <span className="text-3xl mb-2 block">🔥</span>
                <p className="font-oswald uppercase text-xs tracking-widest text-saddle mb-1">Legacy</p>
                <p className="font-playfair font-bold text-xl text-charcoal">13+ Years Serving Austin</p>
              </div>
              <div className="text-center sm:text-left">
                <span className="text-3xl mb-2 block">🍔</span>
                <p className="font-oswald uppercase text-xs tracking-widest text-saddle mb-1">Quality</p>
                <p className="font-playfair font-bold text-xl text-charcoal">100% Fresh Beef</p>
              </div>
              <div className="text-center sm:text-left">
                <span className="text-3xl mb-2 block">⭐</span>
                <p className="font-oswald uppercase text-xs tracking-widest text-saddle mb-1">Community</p>
                <p className="font-playfair font-bold text-xl text-charcoal">4.9 Stars (2.4k+ Reviews)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Menu = () => {
  const menuItems = [
    {
      name: "The OG Calloway",
      price: "$13.50",
      desc: "Double smash patty, American cheese, shredded iceberg, white onion, pickles, yellow mustard, ketchup. The one that started it all.",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
    },
    {
      name: "The Smoke Ring",
      price: "$16.00",
      desc: "Thick-cut house-smoked brisket patty, smoked gouda, crispy fried shallots, chipotle aioli, on a brioche bun. Austin's favorite.",
      img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400"
    },
    {
      name: "The Ranch Hand",
      price: "$14.50",
      desc: "Beef patty, pepper jack, jalapeño bacon, avocado ranch, fresh jalapeño slices, toasted potato bun.",
      img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400"
    },
    {
      name: "The Garden Stack",
      price: "$13.00",
      desc: "Housemade black bean & roasted corn patty, pepper jack, tomato, lettuce, chipotle mayo. Nobody misses the beef.",
      img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400"
    },
    {
      name: "Kids' Little Smoky",
      price: "$7.50",
      desc: "Single smash patty, American cheese, ketchup only. Served with fries and a juice box.",
      img: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=400"
    },
    {
      name: "Loaded Fries",
      price: "$8.00",
      desc: "Crispy skin-on fries, smoked brisket bits, cheddar cheese sauce, pickled jalapeños, green onion.",
      img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400"
    }
  ];

  return (
    <section id="menu" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-oswald uppercase tracking-widest text-ember font-bold mb-4">Signature Menu</p>
          <h2 className="text-4xl md:text-5xl font-playfair mb-4">Our Famous Stacks</h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto text-lg">
            Every burger is hand-smashed to order on a 500° griddle. No exceptions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, idx) => (
            <motion.div 
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-saddle/5"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-ember text-white px-3 py-1 font-oswald text-sm tracking-widest rounded-sm shadow-lg">
                  {item.price}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-playfair mb-3 group-hover:text-ember transition-colors">{item.name}</h3>
                <p className="text-charcoal/70 mb-6 line-clamp-3 font-lato leading-relaxed">
                  {item.desc}
                </p>
                <button className="w-full border border-saddle/20 py-3 font-oswald uppercase tracking-widest text-sm hover:bg-charcoal hover:text-white transition-all flex items-center justify-center gap-2">
                  Add to Order <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SpecialsBanner = ({ onToggleCall, isCallActive }: { onToggleCall: () => void, isCallActive: boolean }) => {
  return (
    <section id="specials" className="bg-amber-smoke py-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
        <Flame className="w-64 h-64 -mr-20 -mt-20" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-oswald uppercase tracking-widest">Limited Time</span>
              <h2 className="text-3xl md:text-4xl font-playfair italic">🔥 This Week's Special</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-playfair font-bold mb-4">The Texan Triple</h3>
            <p className="text-xl opacity-90 mb-2">Three smash patties, three cheeses, bacon jam, comeback sauce.</p>
            <p className="text-2xl font-oswald uppercase tracking-widest font-bold">$21 all week. Available dine-in only.</p>
            <p className="mt-6 text-sm opacity-75 italic">Specials rotate weekly. Ask our AI host for this week's deal — just hit the mic button.</p>
          </div>
          <button 
            onClick={onToggleCall}
            className={`${isCallActive ? 'bg-ember' : 'bg-charcoal'} text-white px-10 py-5 rounded-sm font-oswald uppercase tracking-widest hover:bg-ember transition-all shadow-2xl flex items-center gap-3 group`}
          >
            {isCallActive ? 'End Call' : 'Ask Our AI Host'} <Mic className={`w-5 h-5 ${isCallActive ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'}`} />
          </button>
        </div>
      </div>
    </section>
  );
};

const Catering = () => {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <p className="font-oswald uppercase tracking-widest text-ember font-bold mb-4">Events & Groups</p>
            <h2 className="text-4xl md:text-5xl font-playfair mb-8">Feed the Whole Crew</h2>
            <p className="text-charcoal/80 text-lg leading-relaxed mb-8 font-lato">
              Stack & Smoke caters backyard parties, office lunches, school events, and everything in between. Family Pack starts at just $65 — feeds 6 people. We bring the smoker to you.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Minimum 10-person events",
                "Burgers, fries, drinks included",
                "48-hour advance booking",
                "Austin & surrounding areas"
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-charcoal/90">
                  <CheckCircle2 className="w-5 h-5 text-ember" />
                  <span className="font-lato font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <button className="bg-ember text-white px-10 py-4 rounded-sm font-oswald uppercase tracking-widest hover:bg-ember/90 transition-all shadow-xl">
              Request Catering Quote
            </button>
          </div>
          
          <div className="order-1 md:order-2">
            <div className="aspect-video rounded-sm overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800" 
                alt="Catering Setup" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Booking = ({ onToggleCall, isCallActive }: { onToggleCall: () => void, isCallActive: boolean }) => {
  return (
    <section id="book" className="py-24 bg-charcoal text-white relative overflow-hidden">
      {/* Smoke Texture Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-screen">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-playfair italic mb-6">Reserve Your Spot</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto font-lato">
            Dine-in available Tuesday through Sunday. Reservations recommended for groups of 4+. Or just walk in — we always find room for family.
          </p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/5 p-8 md:p-12 rounded-sm backdrop-blur-sm border border-white/10 shadow-2xl">
          <div className="space-y-2">
            <label className="font-oswald uppercase text-xs tracking-widest text-white/50">Full Name</label>
            <input type="text" className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-sm focus:outline-none focus:border-ember transition-colors" placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <label className="font-oswald uppercase text-xs tracking-widest text-white/50">Phone Number</label>
            <input type="tel" className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-sm focus:outline-none focus:border-ember transition-colors" placeholder="(512) 000-0000" />
          </div>
          <div className="space-y-2">
            <label className="font-oswald uppercase text-xs tracking-widest text-white/50">Date</label>
            <input type="date" className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-sm focus:outline-none focus:border-ember transition-colors" />
          </div>
          <div className="space-y-2">
            <label className="font-oswald uppercase text-xs tracking-widest text-white/50">Time</label>
            <select className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-sm focus:outline-none focus:border-ember transition-colors appearance-none">
              <option className="bg-charcoal">11:00 AM</option>
              <option className="bg-charcoal">11:30 AM</option>
              <option className="bg-charcoal">12:00 PM</option>
              <option className="bg-charcoal">12:30 PM</option>
              <option className="bg-charcoal">1:00 PM</option>
              <option className="bg-charcoal">6:00 PM</option>
              <option className="bg-charcoal">7:00 PM</option>
              <option className="bg-charcoal">8:00 PM</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="font-oswald uppercase text-xs tracking-widest text-white/50">Party Size</label>
            <input type="number" min="1" max="20" className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-sm focus:outline-none focus:border-ember transition-colors" placeholder="2" />
          </div>
          <div className="space-y-2">
            <label className="font-oswald uppercase text-xs tracking-widest text-white/50">Special Requests</label>
            <input type="text" className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-sm focus:outline-none focus:border-ember transition-colors" placeholder="Birthday, high chair, etc." />
          </div>
          <div className="md:col-span-2 pt-4">
            <button type="button" className="w-full bg-ember text-white py-4 rounded-sm font-oswald uppercase tracking-widest hover:bg-ember/90 transition-all shadow-xl active:scale-[0.98]">
              Book My Table
            </button>
          </div>
          <div className="md:col-span-2 text-center pt-6 border-t border-white/10 mt-4">
            <p className="text-white/50 text-sm flex items-center justify-center gap-2">
              Prefer to call? Ask our AI Host to book for you <ArrowRight className="w-4 h-4" /> 
              <button 
                type="button" 
                onClick={onToggleCall}
                className={`${isCallActive ? 'text-ember' : 'text-amber-smoke'} hover:text-white transition-colors flex items-center gap-1 ml-1 font-bold`}
              >
                <Mic className={`w-4 h-4 ${isCallActive ? 'animate-pulse' : ''}`} /> {isCallActive ? 'End Call' : 'Talk to AI'}
              </button>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="rounded-sm overflow-hidden shadow-xl h-[500px] border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3444.123456789!2d-97.740!3d30.320!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644ca0000000001%3A0x0000000000000000!2s4812%20Burnet%20Rd%2C%20Austin%2C%20TX%2078756!5e0!3m2!1sen!2sus!4v1234567890" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Stack & Smoke Location"
            ></iframe>
          </div>
          
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-playfair mb-8">Find Us in Burnet</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-ember/10 p-3 rounded-sm h-fit">
                  <MapPin className="w-6 h-6 text-ember" />
                </div>
                <div>
                  <h4 className="font-oswald uppercase text-sm tracking-widest text-saddle mb-1">Address</h4>
                  <p className="text-lg text-charcoal font-lato">4812 Burnet Road, Austin, TX 78756</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-ember/10 p-3 rounded-sm h-fit">
                  <Clock className="w-6 h-6 text-ember" />
                </div>
                <div>
                  <h4 className="font-oswald uppercase text-sm tracking-widest text-saddle mb-1">Hours</h4>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-charcoal font-lato">
                    <p className="font-bold">Monday</p><p className="text-ember font-bold">CLOSED</p>
                    <p>Tue – Thu</p><p>11:00 AM – 9:00 PM</p>
                    <p>Fri – Sat</p><p>11:00 AM – 10:30 PM</p>
                    <p>Sunday</p><p>12:00 PM – 8:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-ember/10 p-3 rounded-sm h-fit">
                  <Phone className="w-6 h-6 text-ember" />
                </div>
                <div>
                  <h4 className="font-oswald uppercase text-sm tracking-widest text-saddle mb-1">Contact</h4>
                  <p className="text-lg text-charcoal font-lato">(512) 448-9200</p>
                  <p className="text-charcoal/60 font-lato">hello@stackandsmoke.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="bg-charcoal text-white px-6 py-3 rounded-sm font-oswald text-sm uppercase tracking-widest hover:bg-ember transition-all">Get Directions</a>
              <a href="#" className="border border-charcoal text-charcoal px-6 py-3 rounded-sm font-oswald text-sm uppercase tracking-widest hover:bg-charcoal hover:text-white transition-all">Order Pickup</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Marcus T.", loc: "South Austin", text: "The Smoke Ring is hands down the best burger in Austin. We come every Friday." },
    { name: "Jennifer K.", loc: "Cedar Park", text: "My kids ask for Little Smoky every single weekend. The staff remembers their names. That means everything." },
    { name: "Devon R.", loc: "Downtown Austin", text: "Their AI phone thing booked my table in like 30 seconds. Wild. Burger was even better." },
    { name: "Sarah M.", loc: "Round Rock", text: "Catered our company cookout for 40 people. Flawless. Everyone is still talking about it." },
    { name: "Tom W.", loc: "East Austin", text: "Moved to Austin 2 years ago. Stack & Smoke made it feel like home immediately." },
    // Full duplicate set for seamless infinite scroll (translateX(-50%) lands exactly at start)
    { name: "Marcus T.", loc: "South Austin", text: "The Smoke Ring is hands down the best burger in Austin. We come every Friday." },
    { name: "Jennifer K.", loc: "Cedar Park", text: "My kids ask for Little Smoky every single weekend. The staff remembers their names. That means everything." },
    { name: "Devon R.", loc: "Downtown Austin", text: "Their AI phone thing booked my table in like 30 seconds. Wild. Burger was even better." },
    { name: "Sarah M.", loc: "Round Rock", text: "Catered our company cookout for 40 people. Flawless. Everyone is still talking about it." },
    { name: "Tom W.", loc: "East Austin", text: "Moved to Austin 2 years ago. Stack & Smoke made it feel like home immediately." },
  ];

  return (
    <section className="py-20 bg-surface border-y border-saddle/5 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {reviews.map((review, idx) => (
          <div key={idx} className="inline-block w-[400px] mx-4 bg-white p-8 shadow-md border border-saddle/5 rounded-sm">
            <div className="flex text-amber-smoke mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="text-charcoal/80 italic mb-6 whitespace-normal font-lato leading-relaxed">"{review.text}"</p>
            <div>
              <p className="font-playfair font-bold text-charcoal">{review.name}</p>
              <p className="font-oswald uppercase text-[10px] tracking-widest text-saddle">{review.loc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2">
              <Flame className="w-8 h-8 text-ember fill-ember" />
              <span className="font-playfair text-2xl font-bold tracking-tight">
                Stack <span className="text-ember">&</span> Smoke
              </span>
            </a>
            <p className="text-white/50 font-lato leading-relaxed">
              Where Every Bite Feels Like Home. Family-owned and hand-smashed in the heart of Austin since 2011.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-ember transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-ember transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-ember transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-oswald uppercase tracking-widest text-sm mb-8 text-ember">Quick Links</h4>
            <ul className="space-y-4 font-lato text-white/70">
              <li><a href="#story" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Menu Stacks</a></li>
              <li><a href="#specials" className="hover:text-white transition-colors">Weekly Specials</a></li>
              <li><a href="#book" className="hover:text-white transition-colors">Book a Table</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Find Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-oswald uppercase tracking-widest text-sm mb-8 text-ember">Hours</h4>
            <ul className="space-y-2 font-lato text-white/70">
              <li className="flex justify-between"><span>Mon</span><span className="text-ember">CLOSED</span></li>
              <li className="flex justify-between"><span>Tue – Thu</span><span>11AM – 9PM</span></li>
              <li className="flex justify-between"><span>Fri – Sat</span><span>11AM – 10:30PM</span></li>
              <li className="flex justify-between"><span>Sun</span><span>12PM – 8PM</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-oswald uppercase tracking-widest text-sm mb-8 text-ember">Newsletter</h4>
            <p className="text-white/50 text-sm mb-4 font-lato">Join the family for secret specials and neighborhood news.</p>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 px-4 py-2 rounded-l-sm focus:outline-none focus:border-ember w-full" />
              <button className="bg-ember px-4 py-2 rounded-r-sm hover:bg-ember/90 transition-all"><ChevronRight /></button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/30 text-sm font-lato">
            © 2025 Stack & Smoke Burger Co. All rights reserved.
          </p>
          <p className="text-white/30 text-sm font-lato flex items-center gap-2">
            Powered by AI Voice Technology <Mic className="w-4 h-4" />
          </p>
        </div>
      </div>
    </footer>
  );
};

const VapiWidget = ({ onToggleCall, isCallActive }: { onToggleCall: () => void, isCallActive: boolean }) => {
  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-3">
      <AnimatePresence>
        {isCallActive && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="bg-white px-4 py-2 rounded-lg shadow-xl border border-ember/20 mb-1"
          >
            <p className="font-oswald uppercase text-[10px] tracking-widest text-ember font-bold">Connected to</p>
            <p className="font-playfair text-charcoal font-bold">Stack & Smoke AI Host</p>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="relative">
        {isCallActive && (
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-ember rounded-full -z-10"
          />
        )}
        <motion.button 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggleCall}
          className={`flex items-center gap-3 px-6 py-4 rounded-full shadow-2xl transition-all duration-500 overflow-hidden group ${
            isCallActive ? 'bg-ember text-white' : 'bg-charcoal text-white hover:bg-ember'
          }`}
        >
          <div className="relative z-10 flex items-center gap-3">
            <div className={`p-1 rounded-full ${isCallActive ? 'bg-white/20' : 'bg-ember/20'}`}>
              <Mic className={`w-6 h-6 ${isCallActive ? 'animate-pulse' : ''}`} />
            </div>
            <span className="font-oswald uppercase tracking-widest text-sm font-bold pr-1">
              {isCallActive ? 'End Call' : 'Talk to Our AI Host'}
            </span>
          </div>
          
          {/* Hover/Active background effect */}
          <div className={`absolute inset-0 transition-transform duration-500 translate-y-full group-hover:translate-y-0 ${
            isCallActive ? 'bg-white/10' : 'bg-ember'
          }`} />
        </motion.button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isCallActive, setIsCallActive] = useState(false);
  const vapi = useMemo(() => new Vapi('4316279d-b617-4712-932b-9f1427809976'), []);

  useEffect(() => {
    const handleCallStart = () => setIsCallActive(true);
    const handleCallEnd = () => setIsCallActive(false);
    const handleError = (e: unknown) => {
      console.error('Vapi error:', e);
      setIsCallActive(false);
    };

    vapi.on('call-start', handleCallStart);
    vapi.on('call-end', handleCallEnd);
    vapi.on('error', handleError);

    return () => {
      vapi.off('call-start', handleCallStart);
      vapi.off('call-end', handleCallEnd);
      vapi.off('error', handleError);
      vapi.stop();
    };
  }, [vapi]);

  const toggleCall = () => {
    if (isCallActive) {
      vapi.stop();
    } else {
      vapi.start('a91a1091-81f2-4de8-b75f-703b69f41cae');
    }
  };

  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <OurStory />
        <Menu />
        <SpecialsBanner onToggleCall={toggleCall} isCallActive={isCallActive} />
        <Catering />
        <Booking onToggleCall={toggleCall} isCallActive={isCallActive} />
        <Location />
        <Testimonials />
      </main>
      <Footer />
      <VapiWidget onToggleCall={toggleCall} isCallActive={isCallActive} />
    </div>
  );
}
