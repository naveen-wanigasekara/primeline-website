import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import { 
  FLEET_DATA, 
  SERVICES_DATA, 
  DESTINATIONS, 
  TESTIMONIALS 
} from './constants';
import { BookingFormData } from './types';

// Constants for branding
const LOGO_PATH = 'https://api.screenshotmachine.com/?key=ca373f&url=https%3A%2F%2Fraw.githubusercontent.com%2Fstatic-assets%2Flogo.png&dimension=1024x1024'; // Fallback to path, assume user has logo.png
// Note: In a real scenario, we'd use the provided logo.png. 
// For this demo, I'll use a stylized CSS logo container that mimics the provided image if the path fails.

// Components
const SectionTitle: React.FC<{ title: string; subtitle?: string; dark?: boolean }> = ({ title, subtitle, dark }) => (
  <div className="text-center mb-12 px-4">
    <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 ${dark ? 'text-white' : 'text-slate-900'}`}>
      {title}
    </h2>
    {subtitle && <p className={`max-w-2xl mx-auto text-lg ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>}
    <div className={`w-20 h-1.5 mx-auto mt-6 rounded-full ${dark ? 'bg-amber-400' : 'bg-amber-500'}`}></div>
  </div>
);

const App: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    pickup: '',
    destination: '',
    date: '',
    vehicleType: 'car',
    passengers: '1',
    message: ''
  });
  
  // AI Itinerary State
  const [itineraryInput, setItineraryInput] = useState({
    days: '7',
    start: 'Colombo',
    interests: [] as string[]
  });
  const [generatedItinerary, setGeneratedItinerary] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItineraryInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setItineraryInput(prev => ({ ...prev, [name]: value }));
  };

  const toggleInterest = (interest: string) => {
    setItineraryInput(prev => ({
      ...prev,
      interests: prev.interests.includes(interest) 
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const generateAIItinerary = async () => {
    setIsGenerating(true);
    setGeneratedItinerary('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Create a professional ${itineraryInput.days}-day Sri Lanka travel itinerary starting from ${itineraryInput.start}. 
        Focus on these interests: ${itineraryInput.interests.join(', ')}. 
        The itinerary should be logically routed (e.g., Colombo -> Kandy -> Ella -> South Coast). 
        Mention how Primeline Tours transport (Cars/Vans) makes this route easier. 
        Format with clear headers for each day. Keep the tone professional, inviting, and budget-friendly.`,
        config: {
          systemInstruction: "You are a professional travel consultant for 'Primeline Tours & Transport', a top-rated Sri Lankan transport provider. Your goal is to provide realistic, geographically sensible itineraries that encourage using professional drivers for safety and convenience. Use markdown formatting. Use bold text for key activities and H3 headers for Days.",
        },
      });
      
      setGeneratedItinerary(response.text || "Sorry, I couldn't generate an itinerary right now. Please try again.");
    } catch (error) {
      console.error("AI Generation Error:", error);
      setGeneratedItinerary("Our AI planner is currently resting. Please contact us directly for a custom quote!");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '', phone: '', pickup: '', destination: '', 
        date: '', vehicleType: 'car', passengers: '1', message: ''
      });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const useItineraryInBooking = () => {
    setFormData(prev => ({
      ...prev,
      pickup: itineraryInput.start,
      message: `I'd like to book a trip based on the AI generated ${itineraryInput.days}-day itinerary focusing on ${itineraryInput.interests.join(', ')}.`
    }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    const text = `Hi Primeline Tours, I'd like to inquire about a transport service. My details: Name: ${formData.name}, Date: ${formData.date}, Route: ${formData.pickup} to ${formData.destination}`;
    window.open(`https://wa.me/94771234567?text=${encodeURIComponent(text)}`, '_blank'); // Whatsapp number placeholder
  };

  return (
    <div className="min-h-screen selection:bg-amber-200 selection:text-amber-900">
      {/* Sticky Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 ${
        scrolled ? 'bg-slate-900 shadow-2xl py-2' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <img 
                src="logo.png" 
                alt="Primeline Tours Logo" 
                className="w-full h-full object-contain drop-shadow-xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://img.icons8.com/color/96/shield.png";
                  (e.target as HTMLImageElement).className = "w-12 h-12 opacity-50";
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black tracking-tighter text-amber-400 leading-none">
                PRIMELINE
              </span>
              <span className="text-[10px] md:text-xs font-bold text-white tracking-[0.2em] uppercase opacity-80">
                Tours & Transport
              </span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            {['Home', 'About', 'Fleet', 'Services', 'Destinations', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-bold text-white hover:text-amber-400 transition-all relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-amber-400 after:transition-all hover:after:w-full"
              >
                {item}
              </a>
            ))}
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView()}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-full text-sm font-black transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/20"
            >
              BOOK NOW
            </button>
          </div>
          
          <button className="lg:hidden text-2xl text-white">
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="hero-gradient h-screen flex items-center justify-center text-center px-4 pt-20 relative">
        <div className="absolute inset-0 bg-slate-950/40"></div>
        <div className="max-w-5xl space-y-8 animate-fade-in relative z-10">
          <div className="inline-flex items-center gap-3 bg-amber-500 text-slate-900 px-5 py-2 rounded-full text-xs md:text-sm font-black tracking-widest uppercase mb-4 shadow-2xl">
            <i className="fa-solid fa-shield-halved"></i>
            Your Trusted Travel Partner
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.1] drop-shadow-2xl">
            Explore Sri Lanka <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Without the Stress
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/95 font-semibold max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            Affordable, reliable, and professional island-wide transport services. 
            From luxury cars to spacious buses, we drive your comfort.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-6">
            <a href="#contact" className="w-full sm:w-auto px-10 py-5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-2xl font-black text-xl shadow-2xl shadow-amber-500/40 transition-all flex items-center justify-center gap-3 group">
              Start Booking <i className="fa-solid fa-chevron-right group-hover:translate-x-1 transition-transform"></i>
            </a>
            <button onClick={openWhatsApp} className="w-full sm:w-auto px-10 py-5 bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 backdrop-blur-xl rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-3">
              <i className="fa-brands fa-whatsapp text-2xl text-[#25D366]"></i> WhatsApp Us
            </button>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-amber-500/10 rounded-[3rem] -rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=1000&auto=format&fit=crop" 
                alt="Sri Lanka scenic road" 
                className="rounded-[2.5rem] shadow-2xl z-10 relative object-cover w-full h-[500px]"
              />
              <div className="absolute -bottom-10 -right-10 bg-slate-900 text-white p-10 rounded-[2rem] hidden lg:block shadow-2xl border-4 border-amber-500/20">
                <p className="text-5xl font-black text-amber-500 mb-1">10+</p>
                <p className="text-xs font-black tracking-widest uppercase opacity-70">Years of Trusted<br/>Excellence</p>
              </div>
            </div>
            <div className="space-y-8">
              <div className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 font-black tracking-widest uppercase text-xs rounded-lg">
                Who We Are
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                Sri Lanka's Preferred <span className="text-amber-500">Premium Transport</span> Service
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                Primeline Tours & Transport was established to provide travelers with a seamless, safe, and professional way to navigate the island. Our drivers are local ambassadors of Sri Lankan hospitality.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                {[
                  { icon: 'fa-earth-asia', title: 'Island-wide', desc: 'Covering 25 districts.' },
                  { icon: 'fa-id-card-clip', title: 'Expert Drivers', desc: 'Safety vetted professionals.' },
                  { icon: 'fa-shield-heart', title: 'Safety First', desc: 'Daily vehicle inspections.' },
                  { icon: 'fa-tag', title: 'Best Prices', desc: 'Guaranteed budget rates.' }
                ].map((feature, idx) => (
                  <div key={idx} className="flex gap-5 items-start">
                    <div className="flex-shrink-0 w-14 h-14 bg-slate-900 text-amber-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg">
                      <i className={`fa-solid ${feature.icon}`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg mb-1">{feature.title}</h4>
                      <p className="text-sm text-slate-500 font-medium">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section id="fleet" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            title="Our Professional Fleet" 
            subtitle="Explore our range of meticulously maintained vehicles designed for maximum comfort and reliability." 
          />
          <div className="grid md:grid-cols-3 gap-10">
            {FLEET_DATA.map((vehicle) => (
              <div key={vehicle.id} className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all group border border-slate-100 flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img src={vehicle.image} alt={vehicle.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute bottom-4 left-6 bg-amber-500 text-slate-900 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                    {vehicle.capacity}
                  </div>
                </div>
                <div className="p-10 flex-grow flex flex-col">
                  <h3 className="text-2xl font-black mb-4 text-slate-900">{vehicle.title}</h3>
                  <p className="text-slate-500 mb-8 leading-relaxed font-medium">{vehicle.description}</p>
                  <ul className="space-y-4 mb-10">
                    {vehicle.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-4 text-sm font-bold text-slate-700">
                        <div className="w-5 h-5 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-[10px]">
                          <i className="fa-solid fa-check"></i>
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => document.getElementById('contact')?.scrollIntoView()} className="mt-auto w-full py-4 bg-slate-900 text-amber-400 font-black rounded-xl hover:bg-slate-800 transition-all uppercase tracking-widest text-sm shadow-xl">
                    Inquire Availability
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            title="Tailored Travel Solutions" 
            subtitle="More than just a ride, we provide comprehensive travel experiences across Sri Lanka." 
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service) => (
              <div key={service.id} className="p-10 bg-slate-50 rounded-[2.5rem] hover:bg-slate-900 group transition-all duration-500 border border-slate-100">
                <div className="w-20 h-20 bg-white rounded-[1.5rem] flex items-center justify-center text-4xl text-amber-500 mb-8 shadow-md group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-slate-900 transition-all">
                  <i className={`fa-solid ${service.icon}`}></i>
                </div>
                <h3 className="text-2xl font-black mb-4 text-slate-900 group-hover:text-white transition-colors">{service.title}</h3>
                <p className="text-slate-600 group-hover:text-slate-400 transition-colors leading-relaxed font-medium">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section id="destinations" className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionTitle title="Top Island Routes" subtitle="Discover the most requested travel spots with our specialized local tours." dark />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {DESTINATIONS.map((dest, idx) => (
              <div key={idx} className="relative group rounded-[2rem] overflow-hidden aspect-[16/10] cursor-pointer shadow-2xl bg-slate-900">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-8">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h4 className="font-black text-3xl text-amber-400 mb-2">{dest.name}</h4>
                    <p className="text-sm text-white/80 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">{dest.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Itinerary Generator Section */}
      <section className="py-24 bg-slate-900 relative overflow-hidden border-y border-white/5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -mr-48 -mt-48 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -ml-48 -mb-48 animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-2/5">
              <div className="inline-flex items-center gap-3 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-xl text-xs font-black tracking-widest uppercase mb-6">
                <i className="fa-solid fa-sparkles"></i> AI Powered Planner
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8">
                Generate Your <br/>
                <span className="text-amber-500">Dream Itinerary</span>
              </h2>
              <p className="text-slate-400 text-lg font-medium mb-12 leading-relaxed">
                Tell us your preferences and our AI will craft a perfect Sri Lankan adventure mapped to Primeline's reliable transport routes.
              </p>
              
              <div className="space-y-6 bg-white/5 p-8 rounded-[2rem] border border-white/10 backdrop-blur-xl">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-3 uppercase tracking-[0.2em]">How many days?</label>
                  <select name="days" value={itineraryInput.days} onChange={handleItineraryInputChange} className="w-full bg-slate-800 border border-white/10 rounded-xl px-5 py-3 text-white font-bold outline-none focus:ring-2 focus:ring-amber-500 transition-all">
                    {[3, 5, 7, 10, 14].map(d => <option key={d} value={d}>{d} Days</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-3 uppercase tracking-[0.2em]">Start Point</label>
                  <select name="start" value={itineraryInput.start} onChange={handleItineraryInputChange} className="w-full bg-slate-800 border border-white/10 rounded-xl px-5 py-3 text-white font-bold outline-none focus:ring-2 focus:ring-amber-500 transition-all">
                    <option value="Colombo">Colombo (Airport Area)</option>
                    <option value="Negombo">Negombo</option>
                    <option value="Galle">Galle</option>
                    <option value="Kandy">Kandy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-3 uppercase tracking-[0.2em]">Interests</label>
                  <div className="flex flex-wrap gap-2">
                    {['Beaches', 'Culture', 'Wildlife', 'Adventure', 'Relaxing'].map(interest => (
                      <button 
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${
                          itineraryInput.interests.includes(interest) 
                            ? 'bg-amber-500 text-slate-900 shadow-lg shadow-amber-500/20' 
                            : 'bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={generateAIItinerary}
                  disabled={isGenerating}
                  className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-xl transition-all flex items-center justify-center gap-3 shadow-2xl shadow-amber-500/30"
                >
                  {isGenerating ? <i className="fa-solid fa-spinner animate-spin text-xl"></i> : <><i className="fa-solid fa-wand-magic-sparkles"></i> MAGIC GENERATE</>}
                </button>
              </div>
            </div>
            
            <div className="lg:w-3/5 min-h-[500px]">
              {isGenerating ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 border-4 border-amber-500/30 border-t-amber-500 rounded-full animate-spin"></div>
                  <p className="text-amber-500 font-black tracking-widest animate-pulse">CRAFTING YOUR ADVENTURE...</p>
                  <p className="text-slate-500 text-sm max-w-xs">Optimizing routes for safety and maximum sight-seeing time.</p>
                </div>
              ) : generatedItinerary ? (
                <div className="bg-white/5 rounded-[3rem] p-8 lg:p-12 border border-white/10 h-full overflow-y-auto max-h-[700px] scrollbar-thin scrollbar-thumb-amber-500 animate-fade-in">
                  <div className="prose prose-invert prose-amber max-w-none">
                    <ReactMarkdown
                      components={{
                        p: ({ node, ...props }) => <p className="prose-p:leading-relaxed" {...props} />,
                        h3: ({ node, ...props }) => <h3 className="prose-headings:text-amber-500" {...props} />,
                        strong: ({ node, ...props }) => <strong className="prose-strong:text-amber-400" {...props} />,
                      }}
                    >
                      {generatedItinerary}
                    </ReactMarkdown>
                  </div>
                  <div className="mt-12 flex flex-col sm:flex-row gap-5">
                    <button 
                      onClick={useItineraryInBooking}
                      className="flex-1 py-4 bg-amber-500 text-slate-950 font-black rounded-2xl shadow-2xl hover:bg-amber-600 transition-all flex items-center justify-center gap-3"
                    >
                      <i className="fa-solid fa-calendar-check"></i> BOOK THIS TRIP
                    </button>
                    <button 
                      onClick={() => window.print()}
                      className="px-8 py-4 bg-white/10 text-white font-black rounded-2xl hover:bg-white/20 transition-all flex items-center justify-center gap-3"
                    >
                      <i className="fa-solid fa-download"></i> SAVE PLAN
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-white/5 rounded-[3rem] border border-dashed border-white/10">
                  <div className="w-24 h-24 bg-slate-800 text-slate-600 rounded-full flex items-center justify-center text-4xl mb-6">
                    <i className="fa-solid fa-map-location-dot"></i>
                  </div>
                  <h3 className="text-2xl font-black text-slate-400 mb-4">Itinerary Generator</h3>
                  <p className="text-slate-500 max-w-sm">Select your preferences on the left and watch the magic happen. Your personal Sri Lankan journey starts here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <div className="inline-block px-4 py-1.5 bg-slate-900 text-amber-400 font-black tracking-widest uppercase text-xs rounded-lg mb-6">Our Excellence</div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-8">The Gold Standard in <br/><span className="text-amber-500">Island Transportation</span></h2>
              <div className="space-y-10 mt-12">
                {[
                  { title: 'Fixed Transparent Rates', desc: 'Know exactly what you pay before you ride. Zero hidden surcharges.', icon: 'fa-hand-holding-dollar' },
                  { title: 'Multilingual Drivers', desc: 'Communicate easily with drivers proficient in English and local languages.', icon: 'fa-comments' },
                  { title: 'Live Trip Monitoring', desc: 'Your safety is monitored 24/7 for total peace of mind.', icon: 'fa-tower-broadcast' },
                  { title: 'Ultra-Clean Fleet', desc: 'Every vehicle undergoes professional sanitization after every trip.', icon: 'fa-wand-magic-sparkles' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-8 group">
                    <div className="w-16 h-16 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center flex-shrink-0 text-3xl group-hover:scale-110 transition-transform shadow-xl">
                      <i className={`fa-solid ${item.icon}`}></i>
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-slate-900 mb-2">{item.title}</h4>
                      <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative group">
               <div className="aspect-[4/5] bg-amber-500 rounded-[4rem] rotate-3 absolute inset-0 opacity-20 group-hover:rotate-6 transition-transform"></div>
               <img src="https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1000&auto=format&fit=crop" alt="Happy tourists" className="relative z-10 rounded-[4rem] -rotate-3 w-full h-full object-cover shadow-2xl transition-transform group-hover:rotate-0 duration-700" />
               <div className="absolute -bottom-6 -left-6 z-20 bg-slate-900 p-8 rounded-[2rem] shadow-2xl border-4 border-white">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-slate-900">
                      <i className="fa-solid fa-quote-left text-xl"></i>
                    </div>
                    <p className="text-white font-black text-lg italic">Simply the best in SL!</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Global Traveler Reviews" subtitle="Trusted by families and solo travelers from over 50 countries." dark />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 hover:border-amber-500/50 transition-all flex flex-col">
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[...Array(t.rating)].map((_, i) => <i key={i} className="fa-solid fa-star text-xs"></i>)}
                </div>
                <p className="text-slate-300 italic mb-8 leading-relaxed font-medium">"{t.comment}"</p>
                <div className="mt-auto flex items-center gap-5">
                  <div className="relative">
                    <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full border-2 border-amber-500 p-0.5 object-cover" />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-slate-900"><i className="fa-solid fa-check text-[8px] text-white"></i></div>
                  </div>
                  <div>
                    <h5 className="font-black text-white text-base">{t.name}</h5>
                    <p className="text-xs text-amber-500 font-black uppercase tracking-widest">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Booking */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <div className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 font-black tracking-widest uppercase text-xs rounded-lg mb-6">Booking Center</div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">Secure Your Trip</h2>
              <p className="text-xl text-slate-500 mb-12 font-medium leading-relaxed">Ready for a adventure? Our team is standing by to provide a quote.</p>
              <div className="space-y-10">
                <div className="flex items-center gap-8 group">
                  <div className="w-16 h-16 bg-slate-900 text-amber-400 rounded-[1.5rem] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform"><i className="fa-solid fa-phone-volume"></i></div>
                  <div>
                    <p className="text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Direct Hotline</p>
                    <p className="text-2xl font-black text-slate-900">+94 77 123 4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-8 group">
                  <div className="w-16 h-16 bg-slate-900 text-blue-400 rounded-[1.5rem] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform"><i className="fa-solid fa-envelope-open-text"></i></div>
                  <div>
                    <p className="text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Send Inquiry</p>
                    <p className="text-2xl font-black text-slate-900">bookings@primeline.com</p>
                  </div>
                </div>
                <div className="pt-10">
                  <button onClick={openWhatsApp} className="w-full sm:w-auto px-10 py-5 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-[1.5rem] font-black text-xl shadow-2xl flex items-center justify-center gap-4 transition-all hover:-translate-y-1">
                    <i className="fa-brands fa-whatsapp text-3xl"></i> WhatsApp Booking
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-slate-900 rounded-[3rem] p-8 lg:p-12 text-white shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-800">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-24 h-24 bg-amber-500 text-slate-900 rounded-full flex items-center justify-center text-5xl mb-8 animate-bounce"><i className="fa-solid fa-check"></i></div>
                  <h3 className="text-4xl font-black mb-4">Request Sent!</h3>
                  <p className="text-slate-400 mb-10 text-lg font-medium">We will contact you shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="px-8 py-3 border-2 border-amber-500 text-amber-500 font-black rounded-xl hover:bg-amber-500 hover:text-slate-900 transition-all uppercase tracking-widest text-sm">Send another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.2em]">Full Name</label>
                      <input required type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Traveler Name" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none transition-all text-white placeholder:text-white/20" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.2em]">WhatsApp No.</label>
                      <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+Country Code" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none transition-all text-white placeholder:text-white/20" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.2em]">From</label>
                      <input required type="text" name="pickup" value={formData.pickup} onChange={handleInputChange} placeholder="Pickup Location" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none transition-all text-white placeholder:text-white/20" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.2em]">To</label>
                      <input required type="text" name="destination" value={formData.destination} onChange={handleInputChange} placeholder="Destination" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none transition-all text-white placeholder:text-white/20" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.2em]">Date</label>
                      <input required type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none transition-all text-white" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.2em]">Vehicle Selection</label>
                      <select name="vehicleType" value={formData.vehicleType} onChange={handleInputChange} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none transition-all text-white appearance-none cursor-pointer">
                        <option value="car" className="bg-slate-900">Car (1-3 Pax)</option>
                        <option value="van" className="bg-slate-900">Van (4-14 Pax)</option>
                        <option value="bus" className="bg-slate-900">Coach (15-50 Pax)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.2em]">Special Requests</label>
                    <textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="Tell us more..." rows={3} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none transition-all text-white placeholder:text-white/20 resize-none"></textarea>
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-2xl font-black text-xl shadow-2xl transition-all flex items-center justify-center gap-4 group">
                    {isSubmitting ? <i className="fa-solid fa-spinner animate-spin"></i> : <>CONFIRM BOOKING <i className="fa-solid fa-paper-plane text-lg group-hover:translate-x-2 transition-transform"></i></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-20 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-4 mb-8">
                <img src="logo.png" alt="Primeline Logo" className="w-20 h-20 object-contain drop-shadow-2xl" onError={(e) => (e.target as HTMLImageElement).src = "https://img.icons8.com/color/96/shield.png"} />
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-amber-500 tracking-tight">PRIMELINE</span>
                  <span className="text-xs font-bold text-white/50 tracking-[0.3em] uppercase">Tours & Transport</span>
                </div>
              </div>
              <p className="text-white/50 text-lg leading-relaxed max-w-md mb-10 font-medium italic">"Your Trusted Travel Partner in the Wonder of Asia."</p>
              <div className="flex gap-4">
                {['facebook', 'instagram', 'twitter', 'tripadvisor', 'whatsapp'].map(social => (
                  <a key={social} href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-slate-950 transition-all border border-white/10"><i className={`fa-brands fa-${social} text-xl`}></i></a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-black text-sm mb-8 text-amber-500 uppercase tracking-[0.2em]">Quick Links</h4>
              <ul className="space-y-5 text-white/60 font-bold text-sm">
                <li><a href="#about" className="hover:text-amber-500">Story</a></li>
                <li><a href="#fleet" className="hover:text-amber-500">Fleet</a></li>
                <li><a href="#services" className="hover:text-amber-500">Services</a></li>
                <li><a href="#destinations" className="hover:text-amber-500">Destinations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-sm mb-8 text-amber-500 uppercase tracking-[0.2em]">Location</h4>
              <p className="text-white/60 font-bold text-sm mb-6 leading-relaxed">Colombo 03, Sri Lanka</p>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10"><p className="text-xs text-white/40 font-bold">Island-wide Service Available</p></div>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-white/30 text-xs font-bold uppercase tracking-widest">&copy; {new Date().getFullYear()} Primeline Tours & Transport.</p>
            <div className="flex gap-10 text-white/30 text-xs font-black uppercase tracking-widest">
              <a href="#">Privacy</a><a href="#">Terms</a><span className="text-amber-500/50">Made in Sri Lanka</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating CTA */}
      <button onClick={openWhatsApp} className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-5 rounded-full shadow-[0_20px_50px_rgba(37,211,102,0.4)] flex items-center justify-center transition-all hover:scale-110 group">
        <i className="fa-brands fa-whatsapp text-4xl"></i>
      </button>
    </div>
  );
};

export default App;