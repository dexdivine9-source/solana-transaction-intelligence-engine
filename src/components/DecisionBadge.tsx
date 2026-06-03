import { STIEDecision } from '../hooks/useReplayStream';
import { motion } from 'motion/react';
import { GitBranch } from 'lucide-react';

export function DecisionBadge({ decision }: { decision: STIEDecision }) {
  return (
    <motion.div 
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="ml-6 mb-3 p-2.5 rounded border border-cyan-900/40 bg-[#0c1015] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-[2px] h-full bg-cyan-700 rounded-l" />
      <div className="flex items-center gap-2 mb-1.5 pl-1">
        <GitBranch className="w-3 h-3 text-cyan-500" />
        <span className="text-[9px] text-cyan-400 font-mono uppercase tracking-widest font-bold flex-1">
          Divergence: Logic Rerouted
        </span>
        <span className="text-[8px] text-slate-600 font-mono uppercase tracking-tighter">AI Advisory</span>
      </div>
      
      <div className="font-mono text-[10px] text-slate-400 flex items-center gap-4 pl-1">
        <div className="flex items-center gap-1.5">
          <span className="text-slate-600">Route:</span>
          <span className="text-slate-300 bg-slate-800/50 px-1 py-0.5 rounded">{decision.decision}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-600">Tip:</span>
          <span className="text-slate-300">{decision.tip_multiplier}x</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-600">Conf:</span>
          <span className="text-slate-500">{(decision.confidence * 100).toFixed(0)}%</span>
        </div>
      </div>
    </motion.div>
  );
}
