import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, Sliders, Radio, Music, Sun, Moon, Coffee } from 'lucide-react';

export default function StudioSimulator() {
  const [isOnAir, setIsOnAir] = useState(true);
  const [ambientTheme, setAmbientTheme] = useState('warm'); // 'warm', 'night', 'studio'
  
  // Mixer channels
  const [ch1Volume, setCh1Volume] = useState(80); // Host
  const [ch2Volume, setCh2Volume] = useState(75); // Guest
  const [ch3Volume, setCh3Volume] = useState(60); // Music
  const [masterVolume, setMasterVolume] = useState(85);

  const [ch1Mute, setCh1Mute] = useState(false);
  const [ch2Mute, setCh2Mute] = useState(false);
  const [ch3Mute, setCh3Mute] = useState(false);

  // Web Audio Ambient Synthesizer
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const ambientNodesRef = useRef([]);

  // Mic test state
  const [isMicTesting, setIsMicTesting] = useState(false);
  const [micLevel, setMicLevel] = useState(15);
  const micStreamRef = useRef(null);
  const micAnimRef = useRef(null);

  // Canvas visualizer
  const canvasRef = useRef(null);

  // Ambient sound synthesizer using Web Audio API
  const toggleAmbientSound = () => {
    if (isAmbientPlaying) {
      ambientNodesRef.current.forEach(node => {
        try { node.stop ? node.stop() : node.disconnect(); } catch (e) {}
      });
      ambientNodesRef.current = [];
      setIsAmbientPlaying(false);
    } else {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioContext();
        }
        if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume();
        }

        const ctx = audioCtxRef.current;
        const now = ctx.currentTime;
        const nodes = [];

        const ambientGain = ctx.createGain();
        ambientGain.gain.setValueAtTime((ch3Mute ? 0 : ch3Volume / 100) * (masterVolume / 100) * 0.15, now);
        ambientGain.connect(ctx.destination);
        nodes.push(ambientGain);

        const freqs = [174.61, 220.00, 261.63, 329.63, 130.81, 164.81, 196.00];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);

          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.setValueAtTime(0.1 + idx * 0.05, now);
          lfoGain.gain.setValueAtTime(1.5, now);
          lfo.connect(osc.frequency);
          lfo.start(now);
          nodes.push(lfo, lfoGain);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(450, now);

          gain.gain.setValueAtTime(0.04, now);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ambientGain);

          osc.start(now);
          nodes.push(osc, filter, gain);
        });

        ambientNodesRef.current = nodes;
        setIsAmbientPlaying(true);
      } catch (err) {
        console.error("Web Audio not supported", err);
      }
    }
  };

  useEffect(() => {
    if (isAmbientPlaying && ambientNodesRef.current.length > 0) {
      const ambientGain = ambientNodesRef.current[0];
      if (ambientGain && ambientGain.gain && audioCtxRef.current) {
        const now = audioCtxRef.current.currentTime;
        const targetVol = (ch3Mute ? 0 : ch3Volume / 100) * (masterVolume / 100) * 0.15;
        ambientGain.gain.setTargetAtTime(targetVol, now, 0.1);
      }
    }
  }, [ch3Volume, ch3Mute, masterVolume, isAmbientPlaying]);

  // Real Mic Testing using Web Audio API
  const toggleMicTest = async () => {
    if (isMicTesting) {
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach(track => track.stop());
        micStreamRef.current = null;
      }
      if (micAnimRef.current) {
        cancelAnimationFrame(micAnimRef.current);
      }
      setIsMicTesting(false);
      setMicLevel(15);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        micStreamRef.current = stream;
        setIsMicTesting(true);

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const updateLevel = () => {
          analyser.getByteFrequencyData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i];
          }
          const avg = sum / dataArray.length;
          setMicLevel(Math.min(100, Math.max(10, avg * 1.5)));
          micAnimRef.current = requestAnimationFrame(updateLevel);
        };
        updateLevel();
      } catch (err) {
        console.warn("Mic access not granted or unavailable, using simulated level", err);
        setIsMicTesting(true);
        const simInterval = setInterval(() => {
          setMicLevel(Math.floor(25 + Math.random() * 55));
        }, 150);
        micAnimRef.current = simInterval;
      }
    }
  };

  // Oscilloscope Animation on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const effectiveLevel = isMicTesting ? micLevel : (isAmbientPlaying ? 35 : 18);
      const amp = (effectiveLevel / 100) * (canvas.height * 0.35);

      ctx.beginPath();
      ctx.lineWidth = 2.5;

      // Gradient stroke
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0, '#E11D48');
      gradient.addColorStop(0.5, '#F43F5E');
      gradient.addColorStop(1, '#FDA4AF');
      ctx.strokeStyle = gradient;

      for (let x = 0; x < canvas.width; x++) {
        const angle1 = (x / canvas.width) * Math.PI * 4 + phase;
        const angle2 = (x / canvas.width) * Math.PI * 8 - phase * 1.2;
        const y = canvas.height / 2 + Math.sin(angle1) * amp * 0.7 + Math.cos(angle2) * amp * 0.3;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Second harmonic wave
      ctx.beginPath();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      for (let x = 0; x < canvas.width; x++) {
        const angle = (x / canvas.width) * Math.PI * 6 + phase * 0.8;
        const y = canvas.height / 2 + Math.sin(angle) * amp * 0.4;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      phase += (isMicTesting ? 0.08 : 0.03);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMicTesting, micLevel, isAmbientPlaying]);

  return (
    <section id="studio" className="py-24 bg-[#0B0C0E] relative overflow-hidden border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-rose-500/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (VOXEN Style) */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-pink-400 text-xs font-mono font-medium uppercase tracking-widest mb-3">
            <Radio className="w-3.5 h-3.5" />
            <span>ONLINE STUDIO SIMULATOR</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
            MÔ PHỎNG PHÒNG THU TÒA A6
          </h2>
          <p className="mt-3 text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
            Trải nghiệm điều khiển bàn mixer chuyên nghiệp, đo mức micro và kích hoạt không gian âm thanh thư giãn chuẩn bị cho buổi ghi phát thanh thực tế.
          </p>
        </div>

        {/* Studio Console Container */}
        <div className="voxen-card p-6 sm:p-9 border border-white/15 bg-gradient-to-b from-[#15161B] to-[#0E0F12] shadow-voxen">
          
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsOnAir(!isOnAir)}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider transition-all shadow-sm ${
                  isOnAir
                    ? 'bg-rose-500 text-white shadow-pink-glow'
                    : 'bg-white/10 text-slate-400'
                }`}
              >
                <span className={`w-2 h-2 rounded-full bg-white ${isOnAir ? 'animate-ping' : ''}`} />
                <span>ON AIR</span>
              </button>
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                STATUS: {isOnAir ? 'RECORDING READY' : 'STANDBY'}
              </span>
            </div>

            {/* Presets & Ambient Audio Trigger */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10 text-xs">
                <button
                  onClick={() => setAmbientTheme('warm')}
                  className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                    ambientTheme === 'warm' ? 'bg-pink-500 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Coffee className="w-3 h-3" />
                  <span>Ấm cúng</span>
                </button>
                <button
                  onClick={() => setAmbientTheme('night')}
                  className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                    ambientTheme === 'night' ? 'bg-pink-500 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Moon className="w-3 h-3" />
                  <span>Trầm lắng</span>
                </button>
                <button
                  onClick={() => setAmbientTheme('studio')}
                  className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                    ambientTheme === 'studio' ? 'bg-pink-500 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sun className="w-3 h-3" />
                  <span>Chuyên nghiệp</span>
                </button>
              </div>

              <button
                onClick={toggleAmbientSound}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  isAmbientPlaying
                    ? 'bg-pink-500 text-white shadow-pink-glow'
                    : 'bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10'
                }`}
              >
                <Music className="w-3.5 h-3.5" />
                <span>{isAmbientPlaying ? 'Tắt BGM' : 'Bật nhạc Lo-Fi phòng thu'}</span>
              </button>
            </div>
          </div>

          {/* Oscilloscope & Studio Hardware Specs */}
          <div className="grid lg:grid-cols-12 gap-6 my-8">
            
            {/* Visualizer Oscilloscope Canvas (Col 7) */}
            <div className="lg:col-span-7 bg-[#0B0C0E] rounded-2xl p-4 sm:p-5 border border-white/10 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-white/5">
                <span className="flex items-center gap-1.5 text-pink-300">
                  <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                  MASTER WAVE OSCILLOSCOPE
                </span>
                <span>48.0 kHz • 24-bit PCM</span>
              </div>

              <div className="py-4 flex items-center justify-center">
                <canvas 
                  ref={canvasRef} 
                  width={560} 
                  height={130} 
                  className="w-full h-28 object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5">
                <button
                  onClick={toggleMicTest}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                    isMicTesting
                      ? 'bg-pink-500 text-white shadow-pink-glow'
                      : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                  }`}
                >
                  {isMicTesting ? <Mic className="w-3.5 h-3.5 animate-pulse" /> : <MicOff className="w-3.5 h-3.5" />}
                  <span>{isMicTesting ? 'Đang kiểm tra Micro...' : 'Kiểm tra Micro thực tế'}</span>
                </button>

                {/* VU Meter */}
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                  <span>VU:</span>
                  <div className="w-32 h-2.5 bg-white/10 rounded-full overflow-hidden flex">
                    <div 
                      className="bg-gradient-to-r from-pink-500 to-rose-400 h-full transition-all duration-100"
                      style={{ width: `${isMicTesting ? micLevel : (isAmbientPlaying ? 40 : 15)}%` }}
                    />
                  </div>
                  <span className="text-pink-400">{Math.round(isMicTesting ? micLevel : (isAmbientPlaying ? 40 : 15))}%</span>
                </div>
              </div>
            </div>

            {/* Hardware Specifications (Col 5) */}
            <div className="lg:col-span-5 bg-[#0B0C0E] rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-pink-400 pb-2 border-b border-white/5">
                  <Sliders className="w-4 h-4" />
                  <span>TIÊU CHUẨN THIẾT BỊ PHÒNG THU A6</span>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-300 font-sans">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1.5 shrink-0" />
                    <span><strong>Không gian tiêu chuẩn:</strong> Phòng thu cách âm tại Tầng 3 - Tòa A6, nhiệt độ và ánh sáng êm dịu.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1.5 shrink-0" />
                    <span><strong>Micro thu âm:</strong> Cặp mic Rode PodMic lọc âm nền, tối ưu cho giọng nói ấm áp.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1.5 shrink-0" />
                    <span><strong>Tai nghe kiểm âm:</strong> Audio Technica M40x theo dõi âm lượng chuẩn xác.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1.5 shrink-0" />
                    <span><strong>Bảo trợ học thuật:</strong> Trung tâm UPC & Khoa Tâm lý - GD Khai phóng.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-3 border-t border-white/5 text-[11px] font-mono text-slate-400">
                * Quy mô 4 người/ca (Host, khách mời, kỹ thuật, hậu cần) theo đề án.
              </div>
            </div>

          </div>

          {/* 4-Channel Hardware Mixer Console */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold tracking-wider text-white uppercase flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-pink-400" />
                BÀN TRỘN ÂM THANH (4-CHANNEL HARDWARE MIXER)
              </span>
              <span className="text-[10px] font-mono text-slate-400">ANALOG FADER CONSOLE</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* CH1: Host Mic */}
              <div className="bg-[#0B0C0E] p-4 rounded-xl border border-white/10 space-y-3 text-center">
                <span className="text-[11px] font-mono font-bold text-pink-300 block">CH 1: HOST MIC</span>
                <p className="text-[10px] text-slate-400">Hiền Anh / Phương Anh</p>
                <div className="py-2 flex justify-center">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ch1Mute ? 0 : ch1Volume}
                    onChange={(e) => setCh1Volume(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{ch1Mute ? '0%' : `${ch1Volume}%`}</span>
                  <button
                    onClick={() => setCh1Mute(!ch1Mute)}
                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      ch1Mute ? 'bg-rose-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {ch1Mute ? 'MUTED' : 'MUTE'}
                  </button>
                </div>
              </div>

              {/* CH2: Guest Mic */}
              <div className="bg-[#0B0C0E] p-4 rounded-xl border border-white/10 space-y-3 text-center">
                <span className="text-[11px] font-mono font-bold text-pink-300 block">CH 2: GUEST MIC</span>
                <p className="text-[10px] text-slate-400">Chuyên gia / Khách mời</p>
                <div className="py-2 flex justify-center">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ch2Mute ? 0 : ch2Volume}
                    onChange={(e) => setCh2Volume(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{ch2Mute ? '0%' : `${ch2Volume}%`}</span>
                  <button
                    onClick={() => setCh2Mute(!ch2Mute)}
                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      ch2Mute ? 'bg-rose-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {ch2Mute ? 'MUTED' : 'MUTE'}
                  </button>
                </div>
              </div>

              {/* CH3: Lo-Fi Music */}
              <div className="bg-[#0B0C0E] p-4 rounded-xl border border-white/10 space-y-3 text-center">
                <span className="text-[11px] font-mono font-bold text-pink-300 block">CH 3: LO-FI / BGM</span>
                <p className="text-[10px] text-slate-400">Giai điệu thư giãn</p>
                <div className="py-2 flex justify-center">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ch3Mute ? 0 : ch3Volume}
                    onChange={(e) => setCh3Volume(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{ch3Mute ? '0%' : `${ch3Volume}%`}</span>
                  <button
                    onClick={() => setCh3Mute(!ch3Mute)}
                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      ch3Mute ? 'bg-rose-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {ch3Mute ? 'MUTED' : 'MUTE'}
                  </button>
                </div>
              </div>

              {/* Master Output */}
              <div className="bg-[#181920] p-4 rounded-xl border border-pink-500/30 space-y-3 text-center shadow-sm">
                <span className="text-[11px] font-mono font-bold text-white block">MASTER OUTPUT</span>
                <p className="text-[10px] text-pink-400">Âm lượng tổng</p>
                <div className="py-2 flex justify-center">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={masterVolume}
                    onChange={(e) => setMasterVolume(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-pink-400"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span>{masterVolume}%</span>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    LIVE OUT
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
