import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Share2, Play, Eye, Verified, ArrowRight, Sparkles, Radio } from 'lucide-react';
import dreamspaceConcert from '@/assets/dreamspace-concert.jpg';
import dreamspaceWorld from '@/assets/dreamspace-world.jpg';
import creator1 from '@/assets/creator-1.jpg';
import isabellaAvatar from '@/assets/isabella-avatar.png';

const trendingContent = [
  {
    id: 1,
    type: 'live',
    creator: { name: 'Neo-Tokio Stage', avatar: isabellaAvatar, verified: true },
    media: dreamspaceConcert,
    title: 'Concierto 4D Sensorial — 12K en vivo',
    stats: { likes: '24.5K', comments: '1.2K' },
  },
  {
    id: 2,
    type: 'dreamspace',
    creator: { name: 'Santuario Fractal', avatar: creator1, verified: true },
    media: dreamspaceWorld,
    title: 'Nuevo mundo: Cañón Cuántico de Hidalgo',
    stats: { likes: '18.3K', comments: '956' },
  },
  {
    id: 3,
    type: 'stream',
    creator: { name: 'CryptoArtista_MX', avatar: creator1, verified: false },
    media: dreamspaceConcert,
    title: 'Pintando NFT 4D en vivo — Subasta abierta',
    stats: { likes: '8.7K', comments: '432' },
  },
];

const liveStreams = [
  { id: 1, name: 'Isabella', avatar: isabellaAvatar, viewers: '45K', isIsabella: true },
  { id: 2, name: 'Neo-Tokio', avatar: dreamspaceConcert, viewers: '12K' },
  { id: 3, name: 'Fractal', avatar: dreamspaceWorld, viewers: '8K' },
  { id: 4, name: 'Azteca XR', avatar: creator1, viewers: '5K' },
];

export function FeedSection() {
  return (
    <section className="relative py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="font-sovereign text-xl md:text-2xl font-bold">
              <span className="text-gradient-gold">Tendencias</span>
              <span className="text-muted-foreground font-body font-light ml-2 text-base">ahora mismo</span>
            </h2>
          </div>
          <Link to="/feed" className="btn-ghost-gold text-xs flex items-center gap-1.5">
            Ver todo <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>

        {/* Live Streams Strip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 overflow-x-auto scrollbar-hide"
        >
          <div className="flex gap-3 pb-2">
            {liveStreams.map((stream) => (
              <Link key={stream.id} to="/streaming" className="flex flex-col items-center gap-1.5 min-w-[72px] group">
                <div className="relative p-[2px] rounded-full bg-gradient-to-r from-primary to-secondary">
                  <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-background">
                    <img src={stream.avatar} alt={stream.name} className="h-full w-full object-cover" />
                  </div>
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 text-[8px] font-bold bg-destructive text-destructive-foreground rounded-full flex items-center gap-0.5">
                    <Radio className="h-2 w-2" /> LIVE
                  </span>
                </div>
                <span className="text-[10px] text-muted-foreground truncate max-w-[65px] group-hover:text-foreground transition-colors">{stream.name}</span>
                <span className="text-[9px] text-primary">{stream.viewers}</span>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Content Grid - Masonry-like */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trendingContent.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border border-primary/10 bg-card hover:border-primary/25 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.08)] ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              {/* Media */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={post.media} 
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {post.type === 'live' && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-destructive/90 backdrop-blur-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-destructive-foreground animate-pulse" />
                    <span className="text-[10px] font-bold text-destructive-foreground">EN VIVO</span>
                  </div>
                )}

                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full glass-dark text-[11px]">
                  <Eye className="h-3 w-3 text-primary" />
                  <span>{post.stats.likes}</span>
                </div>

                {/* Play overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-14 w-14 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/40">
                    <Play className="h-6 w-6 text-primary fill-primary" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-7 w-7 rounded-full overflow-hidden border border-primary/20">
                    <img src={post.creator.avatar} alt="" className="h-full w-full object-cover" />
                  </div>
                  <span className="text-xs font-medium">{post.creator.name}</span>
                  {post.creator.verified && <Verified className="h-3.5 w-3.5 text-secondary" />}
                </div>
                <h3 className="text-sm font-semibold leading-snug mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <button className="flex items-center gap-1 hover:text-primary transition-colors">
                    <Heart className="h-3.5 w-3.5" />
                    <span className="text-[11px]">{post.stats.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-secondary transition-colors">
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span className="text-[11px]">{post.stats.comments}</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-primary transition-colors ml-auto">
                    <Share2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
