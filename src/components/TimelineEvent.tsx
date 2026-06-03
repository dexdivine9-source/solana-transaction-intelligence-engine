import { TransactionEvent } from '../shared/types';
import { CheckCircle2, XCircle, Clock, Send, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export function TimelineEvent({ event }: { event: TransactionEvent }) {
  const isError = event.state === 'FAILED';
  const isFinal = event.state === 'FINALIZED' || event.state === 'CONFIRMED';
  
  let icon = <Clock className="w-4 h-4 text-slate-400" />;
  let colorClass = 'text-slate-400 border-slate-800 bg-[#141417]';
  
  if (event.state === 'SUBMITTED') {
    icon = <Send className="w-4 h-4 text-cyan-400" />;
    colorClass = 'text-cyan-400 border-cyan-900/30 bg-cyan-950/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]';
  } else if (isFinal) {
    icon = <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
    colorClass = 'text-emerald-400 border-emerald-900/30 bg-emerald-950/20 shadow-[0_0_15px_rgba(52,211,153,0.1)]';
  } else if (isError) {
    icon = <XCircle className="w-4 h-4 text-red-400" />;
    colorClass = 'text-red-400 border-red-900/30 bg-red-950/20';
  } else if (event.source === 'AI_RETRY') {
    icon = <Zap className="w-4 h-4 text-purple-400" />;
    colorClass = 'text-purple-400 border-purple-900/30 bg-purple-950/20 shadow-[0_0_15px_rgba(168,85,247,0.15)]';
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`p-3 rounded-md border ${colorClass} mb-4 relative z-10`}
    >
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-semibold text-[13px] tracking-tight">{event.state}</span>
        </div>
        <div className="text-[10px] uppercase font-mono tracking-widest opacity-70">
          Slot {event.slot}
        </div>
      </div>
      
      <div className="flex justify-between items-end border-t border-black/10 pt-2 mt-2">
        <div className="flex flex-col gap-1">
          {event.failure_type && (
            <span className="text-[10px] font-mono opacity-90 uppercase bg-red-950/40 text-red-300 px-1.5 py-0.5 rounded border border-red-900/50 w-fit">
              {event.failure_type}
            </span>
          )}
          <span className="text-[10px] text-slate-400 font-mono uppercase">Src: {event.source}</span>
        </div>
        
        {event.retry_count > 0 && (
          <span className="bg-black/40 rounded px-1.5 py-0.5 text-[9px] font-mono border border-white/5 shadow-inner">
            Retry #{event.retry_count}
          </span>
        )}
      </div>

      {event.recovery_reason && (
        <div className="mt-2 pt-2 border-t border-slate-700/50">
          <span className="block text-[10px] text-cyan-400 font-bold uppercase tracking-widest leading-tight drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">
            {event.recovery_reason}
          </span>
        </div>
      )}
      
      {/* Visual connector line pointing upwards to previous event */}
      <div className="absolute top-[-16px] left-[18px] w-0.5 h-4 bg-slate-800 -z-10" />
    </motion.div>
  );
}
