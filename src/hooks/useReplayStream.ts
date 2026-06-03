import { useState, useEffect, useCallback } from 'react';
import { TransactionEvent } from '../shared/types';

export interface STIEDecision {
  decision: string;
  tip_multiplier: number;
  wait_slots: number;
  confidence: number;
}

export function useReplayStream() {
  const [baselineEvents, setBaselineEvents] = useState<TransactionEvent[]>([]);
  const [stieEvents, setStieEvents] = useState<TransactionEvent[]>([]);
  const [stieDecision, setStieDecision] = useState<STIEDecision | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  
  const connect = useCallback(() => {
    setBaselineEvents([]);
    setStieEvents([]);
    setStieDecision(null);
    setIsConnected(true);
    
    const eventSource = new EventSource('/api/stream');
    
    eventSource.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        if (parsed.type === 'CONNECTED') {
          console.log('Stream connected');
        } else if (parsed.type === 'BASELINE') {
          setBaselineEvents(prev => [...prev, parsed.data]);
        } else if (parsed.type === 'STIE') {
          setStieEvents(prev => [...prev, parsed.data]);
        } else if (parsed.type === 'STIE_DECISION') {
          setStieDecision(parsed.data);
        }
      } catch (err) {
        console.error('Failed to parse SSE', err);
      }
    };
    
    eventSource.onerror = () => {
      setIsConnected(false);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  useEffect(() => {
    const cleanup = connect();
    return cleanup;
  }, [connect]);

  return { baselineEvents, stieEvents, stieDecision, isConnected, replay: connect };
}
