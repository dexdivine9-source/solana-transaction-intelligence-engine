/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cpu, LayoutTemplate, ShieldCheck, Activity, RefreshCcw } from "lucide-react";
import { useReplayStream } from "./hooks/useReplayStream";
import { TimelineEvent } from "./components/TimelineEvent";
import { DecisionBadge } from "./components/DecisionBadge";

export default function App() {
  const { baselineEvents, stieEvents, stieDecision, isConnected, replay } = useReplayStream();

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-300 font-sans selection:bg-cyan-900/50 selection:text-white flex flex-col overflow-x-hidden">
      {/* Navigation / Header */}
      <header className="border-b border-slate-800 bg-[#0A0A0B] px-6 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.2)]">
              <Cpu className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="text-white font-semibold text-lg tracking-tight">Solana Transaction Intelligence Engine</h1>
              <div className="flex items-center gap-2">
                <span className="bg-purple-900/40 text-purple-400 border border-purple-800 px-1.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-widest">v1.0.4 AI-Dev</span>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Dual-Lane Adaptive Trace</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-8 text-sm text-slate-400">
            <div className="text-right">
              <div className="text-[10px] uppercase text-slate-500 font-mono">Stream Engine</div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-red-500'}`}></span>
                <span className="text-emerald-400 font-mono text-sm">{isConnected ? 'LIVE' : 'OFFLINE'}</span>
              </div>
            </div>
            <button 
              onClick={replay}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#141417] hover:bg-slate-800 border border-slate-700 rounded transition-colors text-xs text-white"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Replay Trace
            </button>
          </div>
        </div>
      </header>

      {/* SUPERIORITY STRIP */}
      <div className="bg-cyan-950/20 border-b border-cyan-900/40 px-6 py-2 flex items-center justify-center gap-10 shadow-[0_4px_20px_rgba(34,211,238,0.03)] z-40 relative">
        <span className="text-[10px] font-mono text-cyan-600 uppercase tracking-widest font-bold">STIE Advantage</span>
        <div className="flex gap-8 font-mono text-[11px] font-bold">
          <span className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]">▲ +45.2% Success Rate</span>
          <span className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]">▼ -58% Retry Overhead</span>
          <span className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]">▲ +71.4% Recovery Rate</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8 flex-1 w-full grid grid-cols-12 gap-10">
        
        {/* Baseline Naive Lane */}
        <section className="col-span-6 flex flex-col pt-4">
          <div className="mb-8 pl-4 border-l-[3px] border-slate-800">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-slate-900 text-slate-400 text-[10px] font-mono uppercase tracking-widest rounded border border-slate-800 mb-2">
              <Activity className="w-3 h-3" />
              LANE A
            </div>
            <h2 className="text-2xl font-semibold text-slate-200 tracking-tight">Naive RPC (Baseline)</h2>
            <p className="text-sm text-slate-500 mt-1">Standard sendTransaction with blind retry loops.</p>
          </div>

          <div className="flex-1 bg-[#0E0E11] rounded-xl border border-slate-800/80 p-6 shadow-inner relative overflow-y-auto max-h-[70vh]">
            <div className="absolute top-0 bottom-0 left-[34px] w-0.5 bg-slate-800/50 z-0"></div>
            
            {baselineEvents.length === 0 && (
              <div className="text-center text-slate-600 font-mono text-xs py-10">Waiting for stream...</div>
            )}
            
            <div className="flex flex-col">
              {baselineEvents.map((event, idx) => (
                <TimelineEvent key={`base-${idx}`} event={event} />
              ))}
            </div>
          </div>
        </section>

        {/* STIE Adaptive Lane */}
        <section className="col-span-6 flex flex-col pt-4">
          <div className="mb-8 pl-4 border-l-[3px] border-cyan-500">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-cyan-950/40 text-cyan-400 text-[10px] font-mono uppercase tracking-widest rounded border border-cyan-900/50 mb-2 shadow-[0_0_10px_rgba(34,211,238,0.1)]">
              <ShieldCheck className="w-3 h-3" />
              LANE B
            </div>
            <h2 className="text-2xl font-semibold text-white tracking-tight">STIE Adaptive Engine</h2>
            <p className="text-sm text-slate-400 mt-1">Real-time observability with dynamic AI recovery.</p>
          </div>

          <div className="flex-1 bg-[#0A0A0E] rounded-xl border border-cyan-900/30 p-6 shadow-[0_0_40px_rgba(34,211,238,0.03)] relative overflow-y-auto max-h-[70vh]">
            <div className="absolute top-0 bottom-0 left-[34px] w-0.5 bg-cyan-900/20 z-0"></div>
            
            {stieEvents.length === 0 && (
              <div className="text-center text-slate-600 font-mono text-xs py-10">Waiting for stream...</div>
            )}

            <div className="flex flex-col">
              {stieEvents.map((event, idx) => {
                // If we reach the retry moment and have a decision, inject the badge
                const showDecision = stieDecision && event.state === 'SUBMITTED' && event.source === 'AI_RETRY';
                
                return (
                  <div key={`stie-wrapper-${idx}`} className="flex flex-col">
                    {showDecision && <DecisionBadge decision={stieDecision} />}
                    <TimelineEvent event={event} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </main>
      
      {/* Bottom Metrics Bar */}
      <footer className="mt-auto border-t border-slate-800 bg-[#0E0E11] px-6 py-4 grid grid-cols-12 gap-8 text-xs text-slate-500 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] z-10 relative">
        <div className="col-span-3 flex flex-col justify-center border-r border-slate-800/80">
          <span className="uppercase font-mono text-[9px] tracking-widest text-slate-500 mb-1">Execution Mode</span>
          <span className="text-white font-mono uppercase tracking-widest text-sm drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">Deterministic Replay Trace</span>
        </div>
        
        <div className="col-span-4 flex items-center justify-between px-4 border-r border-slate-800/80">
          <div className="flex flex-col gap-2">
            <span className="uppercase font-mono text-[10px] tracking-widest text-slate-600 font-bold">Baseline Metrics</span>
            <div className="flex gap-4">
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500">Success Rate</span>
                <span className="text-slate-300 font-mono">46.2%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500">Avg Retries</span>
                <span className="text-slate-300 font-mono">3.1</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500">Recovery Rate</span>
                <span className="text-slate-300 font-mono">14.8%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500">Finality Delay</span>
                <span className="text-red-400 font-mono">12.4s</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-5 flex items-center justify-between px-4">
          <div className="flex flex-col gap-2 w-full">
            <span className="uppercase font-mono text-[10px] tracking-widest text-cyan-500 font-bold">STIE Optimized Metrics</span>
            <div className="flex gap-6 w-full">
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500">Success Rate</span>
                <span className="text-cyan-400 font-mono font-bold">91.4%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500">Avg Retries</span>
                <span className="text-cyan-400 font-mono font-bold">1.3</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500">Recovery Rate</span>
                <span className="text-cyan-400 font-mono font-bold">86.2%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500">Finality Time</span>
                <span className="text-emerald-400 font-mono font-bold">1.8s</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
