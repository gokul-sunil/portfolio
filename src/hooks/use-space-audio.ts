import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Space-themed audio using the Web Audio API.
 * - No background music or ambient sounds
 * - SFX: a short, soft "stardust" chime for navigation clicks
 *
 * Public API is unchanged (startAmbient, stopAmbient, playWhoosh, toggleMute,
 * muted, started) so nothing else in the app needs to change.
 *
 * Everything is synthesized live, so no audio files ship with the app.
 */
export function useSpaceAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const reverbRef = useRef<ConvolverNode | null>(null);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);

  // Short, soft "room" impulse response
  const buildImpulse = (ctx: AudioContext, seconds = 2.4, decay = 2.8) => {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return impulse;
  };

  const ensureCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      const ctx = new AC();
      ctxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
      masterRef.current = master;

      const reverb = ctx.createConvolver();
      reverb.buffer = buildImpulse(ctx);
      const reverbOut = ctx.createGain();
      reverbOut.gain.value = 0.3;
      reverb.connect(reverbOut).connect(master);
      reverbRef.current = reverb;
    }
    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const sendToMix = useCallback((node: AudioNode, dry = 1, wet = 0.4) => {
    const ctx = ctxRef.current;
    if (!ctx || !masterRef.current) return;
    const dryGain = ctx.createGain();
    dryGain.gain.value = dry;
    node.connect(dryGain).connect(masterRef.current);
    if (reverbRef.current && wet > 0) {
      const wetGain = ctx.createGain();
      wetGain.gain.value = wet;
      node.connect(wetGain).connect(reverbRef.current);
    }
  }, []);

  // Start ambient - does nothing now (no background sound)
  const startAmbient = useCallback(() => {
    const ctx = ensureCtx();
    if (!ctx || !masterRef.current) return;
    if (started) return;
    setStarted(true);
  }, [ensureCtx, started]);

  // Stop ambient - does nothing now
  const stopAmbient = useCallback(() => {
    setStarted(false);
  }, []);

  /**
   * Soft "stardust" chime for navigation clicks
   */
  const playWhoosh = useCallback(() => {
    const ctx = ensureCtx();
    if (!ctx || !masterRef.current) return;
    if (muted) return;
    
    const now = ctx.currentTime;

    // Main chime tone
    const ping = ctx.createOscillator();
    ping.type = "sine";
    ping.frequency.setValueAtTime(620, now);
    ping.frequency.exponentialRampToValueAtTime(980, now + 0.15);

    const pingGain = ctx.createGain();
    pingGain.gain.setValueAtTime(0.0001, now);
    pingGain.gain.exponentialRampToValueAtTime(0.25, now + 0.02);
    pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

    ping.connect(pingGain);
    sendToMix(pingGain, 1, 0.5);
    ping.start(now);
    ping.stop(now + 0.35);
    ping.onended = () => ping.disconnect();

    // Soft shimmer noise
    const bufferSize = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(1800, now);
    bp.frequency.exponentialRampToValueAtTime(3500, now + 0.2);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    noise.connect(bp).connect(noiseGain);
    sendToMix(noiseGain, 1, 0.5);
    noise.start(now);
    noise.stop(now + 0.26);
    noise.onended = () => noise.disconnect();
  }, [ensureCtx, sendToMix, muted]);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      if (masterRef.current && ctxRef.current) {
        masterRef.current.gain.linearRampToValueAtTime(
          next ? 0 : 0.5,
          ctxRef.current.currentTime + 0.2
        );
      }
      return next;
    });
  }, []);

  useEffect(() => {
    return () => {
      stopAmbient();
      ctxRef.current?.close();
      ctxRef.current = null;
    };
  }, [stopAmbient]);

  return { startAmbient, stopAmbient, playWhoosh, toggleMute, muted, started };
}