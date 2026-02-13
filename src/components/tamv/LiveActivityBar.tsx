import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, TrendingUp, Shield, Globe, Zap } from 'lucide-react';

const systemMetrics = [
  { icon: Shield, label: 'Anubis Sentinel', value: 'Activo', color: 'text-secondary' },
  { icon: TrendingUp, label: 'MSR Ledger', value: 'Sincronizado', color: 'text-primary' },
  { icon: Globe, label: 'DreamSpaces', value: '1,847 activos', color: 'text-secondary' },
  { icon: Zap, label: 'Dekateotl', value: '7 capas ✓', color: 'text-primary' },
];

export function LiveActivityBar() {
  const [metricIndex, setMetricIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetricIndex(prev => (prev + 1) % systemMetrics.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const metric = systemMetrics[metricIndex];

  return (
    <div className="border-y border-primary/10 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-2.5 overflow-hidden">
          {/* Left - System Status */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Activity className="h-3.5 w-3.5 text-primary animate-pulse" />
              <span className="text-[10px] font-sovereign tracking-widest text-muted-foreground hidden sm:inline">SISTEMA FEDERADO</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={metricIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2"
              >
                <metric.icon className={`h-3 w-3 ${metric.color}`} />
                <span className="text-[11px] text-muted-foreground">{metric.label}:</span>
                <span className={`text-[11px] font-medium ${metric.color}`}>{metric.value}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right - Network Pulse */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 rounded-full bg-primary"
                  animate={{ height: [4, 12, 4] }}
                  transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }}
                />
              ))}
            </div>
            <span className="text-[10px] font-sovereign tracking-wider text-primary">KORIMA ACTIVA</span>
          </div>
        </div>
      </div>
    </div>
  );
}
