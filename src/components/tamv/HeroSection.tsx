import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, Zap, Globe, Users, TrendingUp, 
  Play, Shield, Radio, Activity
} from 'lucide-react';
import heroEcosystem from '@/assets/hero-ecosystem.jpg';
import isabellaAvatar from '@/assets/isabella-avatar.png';

const liveActivities = [
  { user: 'AztecWarrior_mx', action: 'creó un DreamSpace', module: 'DreamSpaces', time: '2s' },
  { user: 'CryptoArtista', action: 'ganó 500 MSR en streaming', module: 'Streaming', time: '5s' },
  { user: 'NeoTokio_VR', action: 'publicó un NFT 4D', module: 'Galería', time: '8s' },
  { user: 'IsabellaFan_01', action: 'completó curso de IA Ética', module: 'UTAMV', time: '12s' },
  { user: 'FractalDev', action: 'stake de 10,000 MSR', module: 'Staking', time: '15s' },
  { user: 'KorimaGuild', action: 'propuesta DAO aprobada', module: 'Gobernanza', time: '18s' },
];

export function HeroSection() {
  const [activityIndex, setActivityIndex] = useState(0);
  const [onlineCount, setOnlineCount] = useState(847293);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivityIndex(prev => (prev + 1) % liveActivities.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount(prev => prev + Math.floor(Math.random() * 20 - 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Full Bleed Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroEcosystem} 
          alt="TAMV Omniverse" 
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Live Pulse Grid Overlay */}
      <div className="absolute inset-0 z-[1] opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--primary) / 0.3) 1px, transparent 0)',
          backgroundSize: '60px 60px',
        }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container mx-auto px-4 md:px-6 pt-28 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column - Main Message */}
            <div className="lg:col-span-7">
              {/* Live Status Bar */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-sovereign">
                  <div className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                  <span className="text-[11px] font-sovereign tracking-wider text-foreground/80">ECOSISTEMA EN VIVO</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark">
                  <Users className="h-3 w-3 text-secondary" />
                  <span className="text-[11px] font-mono text-secondary">{onlineCount.toLocaleString()} activos</span>
                </div>
              </motion.div>

              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] mb-6">
                  <span className="font-sovereign text-gradient-gold">TAMV</span>
                  <br />
                  <span className="text-foreground font-body font-extralight text-[0.55em] leading-tight block mt-2">
                    Ecosistema Civilizatorio
                    <br />
                    <span className="text-gradient-isabella">Federado Antifrágil</span>
                  </span>
                </h1>
              </motion.div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base md:text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed"
              >
                Red social · Metaverso XR · Economía justa · Universidad · 
                Streaming 4D · Marketplace — todo en un solo ecosistema soberano 
                para millones de ciudadanos digitales.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap items-center gap-3 mb-10"
              >
                <Link to="/auth" className="btn-sovereign group">
                  <span className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Unirse a la Federación
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
                <Link to="/dreamspaces" className="btn-ghost-gold flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Explorar DreamSpaces
                </Link>
              </motion.div>

              {/* Live Activity Feed */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="relative h-12 overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activityIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass-dark">
                      <Activity className="h-3.5 w-3.5 text-primary animate-pulse" />
                      <span className="text-xs text-foreground/90">
                        <span className="text-primary font-semibold">{liveActivities[activityIndex].user}</span>
                        {' '}{liveActivities[activityIndex].action}
                      </span>
                      <span className="text-[10px] text-muted-foreground">hace {liveActivities[activityIndex].time}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Right Column - Ecosystem Pulse */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-5 hidden lg:block"
            >
              <div className="relative">
                {/* Central Orb */}
                <div className="relative w-full aspect-square max-w-[420px] mx-auto">
                  {/* Outer Ring */}
                  <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_30s_linear_infinite]">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 h-2 w-2 rounded-full bg-secondary shadow-[0_0_10px_hsl(var(--secondary))]" />
                  </div>
                  {/* Middle Ring */}
                  <div className="absolute inset-8 rounded-full border border-secondary/15 animate-[spin_20s_linear_infinite_reverse]">
                    <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
                  </div>
                  {/* Inner Ring */}
                  <div className="absolute inset-16 rounded-full border border-primary/10 animate-[spin_15s_linear_infinite]" />
                  
                  {/* Center Content */}
                  <div className="absolute inset-20 rounded-full glass-sovereign flex flex-col items-center justify-center border border-primary/20">
                    <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-secondary/50 mb-3">
                      <img src={isabellaAvatar} alt="Isabella AI" className="h-full w-full object-cover" />
                    </div>
                    <span className="font-sovereign text-xs tracking-widest text-secondary mb-1">ISABELLA AI</span>
                    <span className="text-[10px] text-muted-foreground">Guardiana Activa</span>
                  </div>

                  {/* Floating Module Cards */}
                  {[
                    { icon: Play, label: 'Streaming', pos: 'top-4 left-4', color: 'text-primary' },
                    { icon: Globe, label: 'DreamSpaces', pos: 'top-4 right-4', color: 'text-secondary' },
                    { icon: Shield, label: 'Anubis', pos: 'bottom-4 left-4', color: 'text-primary' },
                    { icon: TrendingUp, label: 'MSR', pos: 'bottom-4 right-4', color: 'text-secondary' },
                  ].map((mod, i) => (
                    <motion.div
                      key={mod.label}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + i * 0.15 }}
                      className={`absolute ${mod.pos} glass-dark rounded-xl px-3 py-2 flex items-center gap-2`}
                    >
                      <mod.icon className={`h-3.5 w-3.5 ${mod.color}`} />
                      <span className="text-[10px] font-medium">{mod.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="relative z-10 border-t border-primary/10"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-primary/10">
            {[
              { label: 'Ciudadanos', value: '2.4M+', icon: Users },
              { label: 'DreamSpaces', value: '12,400+', icon: Globe },
              { label: 'MSR Circulación', value: '∞', icon: Zap },
              { label: 'Streams Activos', value: '1,847', icon: Radio },
              { label: 'Justicia', value: '70/20/10', icon: Shield },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 py-4 px-4 md:px-6">
                <stat.icon className="h-4 w-4 text-primary shrink-0 hidden md:block" />
                <div>
                  <div className="font-sovereign text-sm md:text-base font-bold text-foreground">{stat.value}</div>
                  <div className="text-[10px] text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
