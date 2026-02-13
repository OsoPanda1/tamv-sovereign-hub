import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Play, Globe, Wallet, GraduationCap, ShoppingBag, 
  Ticket, Heart, Image, Vote, Trophy, Coins, Hash, Radio, 
  Users, Shield, ArrowRight, Zap
} from 'lucide-react';

const ecosystemModules = [
  { 
    icon: Sparkles, label: 'Feed Social', href: '/feed', 
    desc: 'Red social con algoritmo ético',
    status: 'live', users: '845K', color: 'from-primary/20 to-primary/5'
  },
  { 
    icon: Globe, label: 'DreamSpaces', href: '/dreamspaces', 
    desc: 'Mundos virtuales XR/VR/3D',
    status: 'live', users: '234K', color: 'from-secondary/20 to-secondary/5'
  },
  { 
    icon: Play, label: 'Streaming 4D', href: '/streaming', 
    desc: 'Transmisiones inmersivas en vivo',
    status: 'live', users: '127K', color: 'from-primary/20 to-primary/5'
  },
  { 
    icon: Hash, label: 'Canales', href: '/channels', 
    desc: 'Grupos con cifrado cuántico',
    status: 'live', users: '456K', color: 'from-secondary/20 to-secondary/5'
  },
  { 
    icon: Wallet, label: 'MSR Wallet', href: '/wallet', 
    desc: 'Economía soberana 70/20/10',
    status: 'live', users: '1.2M', color: 'from-primary/20 to-primary/5'
  },
  { 
    icon: Coins, label: 'Staking', href: '/staking', 
    desc: 'APY dinámico con auto-compound',
    status: 'live', users: '89K', color: 'from-secondary/20 to-secondary/5'
  },
  { 
    icon: GraduationCap, label: 'Universidad TAMV', href: '/university', 
    desc: 'Educación certificada XR',
    status: 'live', users: '67K', color: 'from-primary/20 to-primary/5'
  },
  { 
    icon: ShoppingBag, label: 'Marketplace', href: '/marketplace', 
    desc: 'Comercio P2P y NFTs',
    status: 'live', users: '345K', color: 'from-secondary/20 to-secondary/5'
  },
  { 
    icon: Image, label: 'Galería NFT', href: '/gallery', 
    desc: 'Museos 4D y subastas',
    status: 'live', users: '56K', color: 'from-primary/20 to-primary/5'
  },
  { 
    icon: Vote, label: 'Gobernanza DAO', href: '/governance', 
    desc: 'Democracia cuántica federada',
    status: 'live', users: '34K', color: 'from-secondary/20 to-secondary/5'
  },
  { 
    icon: Ticket, label: 'Lotería Korima', href: '/lottery', 
    desc: 'Azar auditable blockchain',
    status: 'live', users: '189K', color: 'from-primary/20 to-primary/5'
  },
  { 
    icon: Heart, label: 'Mascotas ADN', href: '/pets', 
    desc: 'Criaturas con genética IA',
    status: 'live', users: '78K', color: 'from-secondary/20 to-secondary/5'
  },
];

export function EcosystemHub() {
  return (
    <section className="relative py-16 md:py-24">
      {/* Section Header */}
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-xs font-sovereign text-primary tracking-[0.3em]">ECOSISTEMA COMPLETO</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black">
              <span className="text-gradient-gold font-sovereign">12 Módulos</span>
              <span className="text-foreground font-body font-light ml-3">Interconectados</span>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Cada módulo es un servicio completo. Juntos forman la primera civilización digital federada del planeta.
          </p>
        </motion.div>

        {/* Modules Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {ecosystemModules.map((mod, i) => (
            <motion.div
              key={mod.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                to={mod.href}
                className="group relative flex flex-col h-full p-4 md:p-5 rounded-2xl border border-primary/10 hover:border-primary/30 bg-gradient-to-br from-card to-background transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)] hover:-translate-y-1"
              >
                {/* Icon + Status */}
                <div className="flex items-start justify-between mb-3">
                  <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center`}>
                    <mod.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    <span className="text-[9px] text-muted-foreground uppercase tracking-wider">Live</span>
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-sovereign text-sm font-bold mb-1 group-hover:text-primary transition-colors">
                  {mod.label}
                </h3>
                <p className="text-[11px] text-muted-foreground leading-relaxed mb-3 flex-1">
                  {mod.desc}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-primary/5">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    <span className="text-[10px] text-muted-foreground">{mod.users}</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
