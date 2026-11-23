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
        const target = (ch3Mute ? 0 : ch3Volume / 100) * (masterVolume / 100) * 0.15;
        ambientGain.gain.setTargetAtTime(target, audioCtxRef.current.currentTime, 0.1);
      }
    }
  }, [ch3Volume, ch3Mute, masterVolume, isAmbientPlaying]);

  useEffect(() => {
    return () => {
      ambientNodesRef.current.forEach(node => {
        try { node.stop ? node.stop() : node.disconnect(); } catch (e) {}
      });
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach(t => t.stop());
      }
      if (micAnimRef.current) {
        cancelAnimationFrame(micAnimRef.current);
      }
    };
  }, []);

  const toggleMicTest = async () => {
    if (isMicTesting) {
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach(t => t.stop());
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
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const audioCtx = new AudioContext();
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const updateMicMeter = () => {
          analyser.getByteFrequencyData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i];
          }
          const avg = sum / dataArray.length;
          setMicLevel(Math.min(100, Math.max(10, avg * 1.5)));
          micAnimRef.current = requestAnimationFrame(updateMicMeter);
        };
        updateMicMeter();
        setIsMicTesting(true);
      } catch (err) {
        setIsMicTesting(true);
        const simInterval = () => {
          setMicLevel(35 + Math.random() * 45);
          micAnimRef.current = requestAnimationFrame(simInterval);
        };
        simInterval();
      }
    }
  };

  // Canvas Waveform Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      const activeFactor = isOnAir ? (isAmbientPlaying || isMicTesting ? 1.0 : 0.4) : 0.1;

      // Subtle minimalist grid
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Primary modern rose-pink gradient wave
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, '#BE123C');
      grad.addColorStop(0.5, '#F43F5E');
      grad.addColorStop(1, '#FB7185');

      ctx.beginPath();
      ctx.strokeStyle = isOnAir ? grad : '#4B2538';
      ctx.lineWidth = 2.5;

      for (let x = 0; x < width; x++) {
        const amplitude = 28 * activeFactor * (ch1Mute ? 0.2 : ch1Volume / 100);
        const y = centerY + Math.sin(x * 0.025 + phase) * amplitude + Math.sin(x * 0.06 - phase * 0.4) * (amplitude * 0.35);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Secondary fine harmonic wave
      ctx.beginPath();
      ctx.strokeStyle = isOnAir ? 'rgba(251, 113, 133, 0.55)' : 'rgba(75, 45, 60, 0.3)';
      ctx.lineWidth = 1.5;

      for (let x = 0; x < width; x++) {
        const amplitude = 18 * activeFactor * (ch2Mute ? 0.2 : ch2Volume / 100);
        const y = centerY + Math.cos(x * 0.02 + phase * 1.1) * amplitude;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += 0.045 * (isOnAir ? 1 : 0.2);
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [isOnAir, isAmbientPlaying, isMicTesting, ch1Volume, ch2Volume, ch1Mute, ch2Mute]);

  const themeGradients = {
    warm: "from-[#180813] via-[#280D20] to-[#12050E]",
    night: "from-[#10040D] via-[#1D0817] to-[#0A0308]",
    studio: "from-[#220B1B] via-[#35102A] to-[#180813]"
  };

  return (
    <section id="studio" className="py-24 bg-brand-deep text-white relative overflow-hidden">
      {/* Background radial atmosphere */}
      <div className={`absolute inset-0 bg-gradient-to-b ${themeGradients[ambientTheme]} opacity-95 transition-all duration-700 pointer-events-none`} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-rose-500/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-3 backdrop-blur-md">
            <Radio className="w-3.5 h-3.5 text-rose-400" />
            <span>Phòng thu tương tác (Online Studio Simulator)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Mô Phỏng Phòng Thu ULIS Connect
          </h2>
          <p className="mt-3 text-rose-100/70 text-sm sm:text-base leading-relaxed">
            Mô phỏng không gian cách âm tại <span className="text-rose-300 font-medium">Tầng 3 - Tòa A6</span> trường Đại học Ngoại ngữ. Tự do tương tác với bảng mixer, thử micro và kích hoạt âm thanh thư giãn.
          </p>
        </div>

        {/* Master Console Container with Minimalist Glass Edge */}
        <div className="rounded-3xl bg-black/60 border border-rose-500/20 shadow-elevated p-6 sm:p-9 backdrop-blur-2xl">
          
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            
            {/* ON AIR Badge Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsOnAir(!isOnAir)}
                className={`relative px-4 py-2 rounded-full font-bold tracking-wider text-xs flex items-center gap-2.5 transition-all shadow-minimal active:scale-95 ${
                  isOnAir 
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-neon-rose border border-rose-400/80' 
                    : 'bg-white/10 text-slate-400 border border-white/10'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isOnAir ? 'bg-white animate-ping' : 'bg-slate-500'}`} />
                <span>{isOnAir ? 'ON AIR' : 'OFF AIR'}</span>
              </button>
              <span className="text-xs text-rose-200/60 hidden sm:inline font-mono">
                {isOnAir ? 'STATUS: RECORDING READY' : 'STATUS: STANDBY'}
              </span>
            </div>

            {/* Atmosphere Presets */}
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
              <button
                onClick={() => setAmbientTheme('warm')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  ambientTheme === 'warm' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-minimal' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Ấm cúng</span>
              </button>
              <button
                onClick={() => setAmbientTheme('night')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  ambientTheme === 'night' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-minimal' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Trầm lắng</span>
              </button>
              <button
                onClick={() => setAmbientTheme('studio')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  ambientTheme === 'studio' ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40 shadow-minimal' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Chuyên nghiệp</span>
              </button>
            </div>

            {/* Ambient Sound Trigger */}
            <button
              onClick={toggleAmbientSound}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                isAmbientPlaying
                  ? 'bg-gradient-to-r from-rose-400 to-pink-500 text-white border-rose-300 shadow-neon-rose'
                  : 'bg-white/5 text-rose-300 border-white/15 hover:bg-white/10'
              }`}
            >
              <Music className={`w-3.5 h-3.5 ${isAmbientPlaying ? 'animate-bounce' : ''}`} />
              <span>{isAmbientPlaying ? 'Đang phát Lo-Fi (Tắt)' : 'Bật nhạc Lo-Fi phòng thu'}</span>
            </button>

          </div>

          {/* Central Waveform & Live Monitor */}
          <div className="grid lg:grid-cols-12 gap-8 my-8 items-center">
            
            {/* Waveform Visualizer (Col 7) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl bg-black/40 border border-white/10 p-4.5 backdrop-blur-md overflow-hidden">
                <div className="flex items-center justify-between text-xs text-rose-200/70 pb-2.5 border-b border-white/5 font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                    <span>MASTER WAVE OSCILLOSCOPE</span>
                  </div>
                  <span className="text-rose-400 text-[11px]">48.0 kHz • 24-bit PCM</span>
                </div>
                
                {/* Oscilloscope Canvas */}
                <div className="relative h-44 w-full flex items-center justify-center">
                  <canvas
                    ref={canvasRef}
                    width={600}
                    height={176}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 right-3 pointer-events-none">
                    <span className="text-[10px] font-agbalumo text-rose-400/40 tracking-widest uppercase">ULIS Connect</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-white/5 font-mono">
                  <span>ROOM: STUDIO A6-03</span>
                  <span>CARDIOID CONDENSER PODMIC</span>
                </div>
              </div>

              {/* Mic Voice Test Widget */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleMicTest}
                    className={`p-3 rounded-full transition-all ${
                      isMicTesting
                        ? 'bg-gradient-to-r from-rose-400 to-pink-500 text-white font-bold shadow-neon-rose'
                        : 'bg-white/10 text-slate-300 hover:text-white hover:bg-white/15'
                    }`}
                  >
                    {isMicTesting ? <Mic className="w-4 h-4 animate-pulse" /> : <MicOff className="w-4 h-4" />}
                  </button>
                  <div>
                    <h4 className="text-xs font-bold text-white">Kiểm tra Micro thực tế</h4>
                    <p className="text-[11px] text-slate-400">
                      {isMicTesting ? 'Nói vào mic của bạn để đo mức âm lượng thu' : 'Nhấn nút để thử micro trước buổi ghi'}
                    </p>
                  </div>
                </div>

                {/* Minimalist VU Meter */}
                <div className="w-full sm:w-48 space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>-40dB</span>
                    <span>-12dB</span>
                    <span className="text-rose-400">0dB</span>
                  </div>
                  <div className="h-2 w-full bg-black/60 rounded-full overflow-hidden p-0.5 border border-white/10">
                    <div 
                      className={`h-full rounded-full transition-all duration-75 ${
                        micLevel > 80 ? 'bg-rose-500' : micLevel > 50 ? 'bg-pink-400' : 'bg-rose-400'
                      }`}
                      style={{ width: `${isMicTesting ? micLevel : 10}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Studio Specifications & Standards (Col 5) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-3.5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
                  <Sliders className="w-4 h-4" />
                  <span>Tiêu Chuẩn Thiết Bị Phòng Thu A6</span>
                </div>
                
                <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    <span><strong>Không gian tiêu chuẩn:</strong> Phòng thu cách âm tại Tầng 3 - Tòa A6, nhiệt độ và ánh sáng êm dịu.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    <span><strong>Micro thu âm:</strong> Cặp mic Rode PodMic lọc âm nền, tối ưu cho giọng nói ấm áp.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    <span><strong>Tai nghe kiểm âm:</strong> Audio Technica M40x theo dõi âm lượng chuẩn xác.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    <span><strong>Bảo trợ học thuật:</strong> Trung tâm UPC & Khoa Tâm lý - GD Khai phóng bảo trợ chuyên môn.</span>
                  </li>
                </ul>

                <div className="pt-3 border-t border-white/10 text-[11px] text-rose-200/80 italic font-mono">
                  * Quy mô 4 người/ca (Host, Khách mời, Kỹ thuật, Hậu cần) theo đề án.
                </div>
              </div>
            </div>

          </div>

          {/* 4-Channel Minimalist Studio Mixer */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-rose-400" />
                <span>Bàn Trộn Âm Thanh (4-Channel Hardware Mixer)</span>
              </h3>
              <span className="text-[11px] text-slate-500 font-mono">ANALOG FADER CONSOLE</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* CH 1: Host Mic */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col items-center backdrop-blur-md">
                <span className="text-xs font-bold text-rose-300 mb-0.5">CH 1: HOST MIC</span>
                <span className="text-[10px] text-slate-400 mb-3">Hiền Anh / Phương Anh</span>
                
                <div className="h-28 flex items-center justify-center my-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ch1Mute ? 0 : ch1Volume}
                    onChange={(e) => setCh1Volume(Number(e.target.value))}
                    disabled={ch1Mute}
                    className="w-24 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500 -rotate-90"
                  />
                </div>
                
                <div className="text-xs font-mono text-slate-300 mt-2 mb-2">
                  {ch1Mute ? 'MUTED' : `${ch1Volume}%`}
                </div>
                
                <button
                  onClick={() => setCh1Mute(!ch1Mute)}
                  className={`w-full py-1 text-[11px] font-semibold rounded-full transition-colors ${
                    ch1Mute ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-white/10 text-slate-300 hover:bg-white/15'
                  }`}
                >
                  {ch1Mute ? 'Muted' : 'Mute'}
                </button>
              </div>

              {/* CH 2: Guest Mic */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col items-center backdrop-blur-md">
                <span className="text-xs font-bold text-pink-300 mb-0.5">CH 2: GUEST MIC</span>
                <span className="text-[10px] text-slate-400 mb-3">Chuyên gia / Khách mời</span>
                
                <div className="h-28 flex items-center justify-center my-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ch2Mute ? 0 : ch2Volume}
                    onChange={(e) => setCh2Volume(Number(e.target.value))}
                    disabled={ch2Mute}
                    className="w-24 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-400 -rotate-90"
                  />
                </div>
                
                <div className="text-xs font-mono text-slate-300 mt-2 mb-2">
                  {ch2Mute ? 'MUTED' : `${ch2Volume}%`}
                </div>
                
                <button
                  onClick={() => setCh2Mute(!ch2Mute)}
                  className={`w-full py-1 text-[11px] font-semibold rounded-full transition-colors ${
                    ch2Mute ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-white/10 text-slate-300 hover:bg-white/15'
                  }`}
                >
                  {ch2Mute ? 'Muted' : 'Mute'}
                </button>
              </div>

              {/* CH 3: Lo-Fi Music */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col items-center backdrop-blur-md">
                <span className="text-xs font-bold text-rose-200 mb-0.5">CH 3: LO-FI / BGM</span>
                <span className="text-[10px] text-slate-400 mb-3">Giai điệu thư giãn</span>
                
                <div className="h-28 flex items-center justify-center my-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ch3Mute ? 0 : ch3Volume}
                    onChange={(e) => setCh3Volume(Number(e.target.value))}
                    disabled={ch3Mute}
                    className="w-24 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-400 -rotate-90"
                  />
                </div>
                
                <div className="text-xs font-mono text-slate-300 mt-2 mb-2">
                  {ch3Mute ? 'MUTED' : `${ch3Volume}%`}
                </div>
                
                <button
                  onClick={() => setCh3Mute(!ch3Mute)}
                  className={`w-full py-1 text-[11px] font-semibold rounded-full transition-colors ${
                    ch3Mute ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-white/10 text-slate-300 hover:bg-white/15'
                  }`}
                >
                  {ch3Mute ? 'Muted' : 'Mute'}
                </button>
              </div>

              {/* Master Gain */}
              <div className="rounded-2xl bg-white/5 border border-rose-500/30 p-4 flex flex-col items-center backdrop-blur-md">
                <span className="text-xs font-bold text-rose-300 mb-0.5">MASTER OUTPUT</span>
                <span className="text-[10px] text-slate-400 mb-3">Âm lượng tổng</span>
                
                <div className="h-28 flex items-center justify-center my-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={masterVolume}
                    onChange={(e) => setMasterVolume(Number(e.target.value))}
                    className="w-24 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500 -rotate-90"
                  />
                </div>
                
                <div className="text-xs font-mono text-slate-300 mt-2 mb-2">
                  {masterVolume}%
                </div>
                
                <div className="w-full py-1 text-[11px] font-semibold rounded-full bg-rose-500/20 text-rose-300 text-center border border-rose-500/30">
                  LIVE OUT
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
