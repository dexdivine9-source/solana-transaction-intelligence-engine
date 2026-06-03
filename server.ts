import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ==============================================
  // STEP 2 & 5: AI ADVISORY & REPLAY ENDPOINTS
  // ==============================================
  
  // POST /api/advise - The Gemini Decision Engine
  app.post("/api/advise", async (req, res) => {
    try {
      const { failure_type, retry_count, slot } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not set" });
      }

      const ai = new GoogleGenAI({ apiKey });
      
      // Strict constrained context format so the LLM doesn't guess
      const prompt = `
        You are the STIE Advisory Engine. Evaluate this transaction failure and output ONLY valid JSON.
        
        INPUT:
        {
          "failure_type": "${failure_type}",
          "retry_count": ${retry_count},
          "slot": ${slot}
        }
        
        OUTPUT FORMAT MUST MATCH EXACTLY:
        {
          "decision": "REBUNDLE" | "RETRY" | "DROP",
          "tip_multiplier": number,
          "wait_slots": number
        }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const jsonString = response.text || "{}";
      res.json(JSON.parse(jsonString));
    } catch (error) {
      console.error("AI Advisory Error:", error);
      res.status(500).json({ error: "AI evaluation failed" });
    }
  });

  // GET /api/stream - Server-Sent Events for deterministic trace replay (The Event Pipe)
  app.get("/api/stream", (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    
    res.write("data: " + JSON.stringify({ type: "CONNECTED" }) + "\n\n");

    const emit = (type, data) => res.write("data: " + JSON.stringify({ type, data }) + "\n\n");

    // The script of events replaying the hackathon story
    const schedule = [
      { delay: 500,  action: () => emit("BASELINE", { signature: "tx_123", state: "SUBMITTED", slot: 1000, timestamp: Date.now(), retry_count: 0, source: "RPC" }) },
      { delay: 500,  action: () => emit("STIE",     { signature: "tx_123", state: "SUBMITTED", slot: 1000, timestamp: Date.now(), retry_count: 0, source: "JITO" }) },
      
      { delay: 1500, action: () => emit("BASELINE", { signature: "tx_123", state: "PROCESSED", slot: 1001, timestamp: Date.now(), retry_count: 0, source: "RPC" }) },
      { delay: 1500, action: () => emit("STIE",     { signature: "tx_123", state: "PROCESSED", slot: 1001, timestamp: Date.now(), retry_count: 0, source: "JITO" }) },
      
      { delay: 3500, action: () => emit("BASELINE", { signature: "tx_123", state: "FAILED", failure_type: "BLOCKHASH_EXPIRED", slot: 1151, timestamp: Date.now(), retry_count: 0, source: "RPC" }) },
      { delay: 3500, action: () => emit("STIE",     { signature: "tx_123", state: "FAILED", failure_type: "BLOCKHASH_EXPIRED", slot: 1151, timestamp: Date.now(), retry_count: 0, source: "JITO" }) },
      
      // Divergence hook
      { delay: 4500, action: () => emit("BASELINE", { signature: "tx_123", state: "SUBMITTED", slot: 1152, timestamp: Date.now(), retry_count: 1, source: "RPC" }) },
      { delay: 4800, action: () => emit("STIE_DECISION", { decision: "REBUNDLE", tip_multiplier: 1.3, wait_slots: 0, confidence: 0.94 }) },
      
      { delay: 5800, action: () => emit("STIE",     { signature: "tx_123", state: "SUBMITTED", slot: 1153, timestamp: Date.now(), retry_count: 1, tip_multiplier: 1.3, source: "AI_RETRY", recovery_reason: "⚠ BLOCKHASH_EXPIRED DETECTED | STIE ROUTING ADJUSTED" }) },
      { delay: 6200, action: () => emit("BASELINE", { signature: "tx_123", state: "FAILED", failure_type: "BLOCKHASH_EXPIRED", slot: 1170, timestamp: Date.now(), retry_count: 1, source: "RPC" }) }, // Baseline fails again identically

      { delay: 7200, action: () => emit("STIE",     { signature: "tx_123", state: "PROCESSED", slot: 1154, timestamp: Date.now(), retry_count: 1, source: "AI_RETRY" }) },
      { delay: 8200, action: () => emit("BASELINE", { signature: "tx_123", state: "SUBMITTED", slot: 1171, timestamp: Date.now(), retry_count: 2, source: "RPC" }) },
      { delay: 9000, action: () => emit("BASELINE", { signature: "tx_123", state: "FAILED", failure_type: "TIMEOUT", slot: 1250, timestamp: Date.now(), retry_count: 2, source: "RPC" }) },
      
      { delay: 9500, action: () => emit("STIE",     { signature: "tx_123", state: "CONFIRMED", slot: 1155, timestamp: Date.now(), retry_count: 1, source: "AI_RETRY" }) },
      { delay: 11000, action: () => emit("STIE",    { signature: "tx_123", state: "FINALIZED", slot: 1180, timestamp: Date.now(), retry_count: 1, source: "AI_RETRY" }) },
    ];

    const timeouts = schedule.map(({delay, action}) => setTimeout(action, delay));
    
    // Cleanup on disconnect
    req.on("close", () => {
      timeouts.forEach(clearTimeout);
      res.end();
    });
  });

  // ==============================================
  // VITE MIDDLEWARE (KEEP LAST)
  // ==============================================
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`STIE Execution Node running on http://localhost:${PORT}`);
  });
}

startServer();
