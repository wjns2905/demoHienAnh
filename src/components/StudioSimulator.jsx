import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, Sliders, Radio, Music, Sun, Moon, Coffee, AlertCircle } from 'lucide-react';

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
      // Stop
      ambientNodesRef.current.forEach(node => {
        try { node.stop ? node.stop() : node.disconnect(); } catch (e) {}
      });
      ambientNodesRef.current = [];
      setIsAmbientPlaying(false);
    } else {
      // Start calm warm studio ambient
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

        // Master ambient gain
        const ambientGain = ctx.createGain();
        ambientGain.gain.setValueAtTime((ch3Mute ? 0 : ch3Volume / 100) * (masterVolume / 100) * 0.15, now);
        ambientGain.connect(ctx.destination);
        nodes.push(ambientGain);

        // Soft chord progression (Fmaj7 - Cmaj7 warm pads)
        const freqs = [174.61, 220.00, 261.63, 329.63, 130.81, 164.81, 196.00];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);

          // Gentle LFO detune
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

  // Update ambient volume when fader changes
  useEffect(() => {
    if (isAmbientPlaying && ambientNodesRef.current.length > 0) {
      const ambientGain = ambientNodesRef.current[0];
      if (ambientGain && ambientGain.gain && audioCtxRef.current) {
        const target = (ch3Mute ? 0 : ch3Volume / 100) * (masterVolume / 100) * 0.15;
        ambientGain.gain.setTargetAtTime(target, audioCtxRef.current.currentTime, 0.1);
      }
    }
  }, [ch3Volume, ch3Mute, masterVolume, isAmbientPlaying]);

  // Clean up Web Audio on unmount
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

  // Mic test handler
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
        // Fallback simulation if permission is denied or no mic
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

      // Draw grid lines
      ctx.strokeStyle = 'rgba(20, 151, 160, 0.15)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw primary wave
      ctx.beginPath();
      ctx.strokeStyle = isOnAir ? '#1497A0' : '#475569';
      ctx.lineWidth = 2.5;

      for (let x = 0; x < width; x++) {
        const amplitude = 25 * activeFactor * (ch1Mute ? 0.2 : ch1Volume / 100);
        const y = centerY + Math.sin(x * 0.03 + phase) * amplitude + Math.sin(x * 0.08 - phase * 0.5) * (amplitude * 0.4);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw secondary harmonized wave
      ctx.beginPath();
      ctx.strokeStyle = isOnAir ? '#06b6d4' : '#334155';
      ctx.lineWidth = 1.5;

      for (let x = 0; x < width; x++) {
        const amplitude = 18 * activeFactor * (ch2Mute ? 0.2 : ch2Volume / 100);
        const y = centerY + Math.cos(x * 0.025 + phase * 1.2) * amplitude;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += 0.05 * (isOnAir ? 1 : 0.2);
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [isOnAir, isAmbientPlaying, isMicTesting, ch1Volume, ch2Volume, ch1Mute, ch2Mute]);

  // Lighting theme classes
  const themeClasses = {
    warm: "from-[#112d3b] via-[#114B67] to-[#0c2430] border-amber-500/30",
    night: "from-[#07131b] via-[#0d2838] to-[#040e14] border-teal-500/40",
    studio: "from-[#172530] via-[#1c3849] to-[#0f1922] border-blue-400/30"
  };

  return (
    <section id="studio" className="py-16 bg-slate-900 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className={`absolute inset-0 bg-gradient-to-br ${themeClasses[ambientTheme]} opacity-90 transition-all duration-700 pointer-events-none`} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Radio className="w-3.5 h-3.5" />
            <span>Mô hình phòng thu trực quan (Online Studio Simulator)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Trải Nghiệm Phòng Thu Podcast ULIS Connect
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            Mô phỏng không gian phòng thu tiêu chuẩn tại <strong className="text-teal-300">Tầng 3 - Tòa A6</strong> trường Đại học Ngoại ngữ. Tương tác với bàn mixer, điều khiển đèn On-Air và cảm nhận không gian lắng nghe ấm áp.
          </p>
        </div>

        {/* Main Studio Frame */}
        <div className="rounded-3xl bg-slate-950/80 border border-slate-800 shadow-2xl p-6 sm:p-8 backdrop-blur-xl">
          
          {/* Top Bar: Studio Controls & Status */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
            
            {/* ON AIR Badge Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsOnAir(!isOnAir)}
                className={`relative px-4 py-2 rounded-xl font-bold tracking-wider text-sm flex items-center gap-2.5 transition-all shadow-md active:scale-95 ${
                  isOnAir 
                    ? 'bg-red-600 text-white glow-on-air border border-red-400' 
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${isOnAir ? 'bg-white animate-ping' : 'bg-slate-500'}`} />
                <span>{isOnAir ? 'ON AIR' : 'OFF AIR'}</span>
              </button>
              <span className="text-xs text-slate-400 hidden sm:inline">
                {isOnAir ? 'Phòng thu đang trong trạng thái sẵn sàng ghi âm' : 'Phòng thu đang tắt đèn thu'}
              </span>
            </div>

            {/* Room Lighting / Atmosphere Preset Switch */}
            <div className="flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 px-2 font-medium">Bầu không khí:</span>
              <button
                onClick={() => setAmbientTheme('warm')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  ambientTheme === 'warm' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Ấm cúng</span>
              </button>
              <button
                onClick={() => setAmbientTheme('night')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  ambientTheme === 'night' ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Trầm lắng</span>
              </button>
              <button
                onClick={() => setAmbientTheme('studio')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  ambientTheme === 'studio' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Chuyên nghiệp</span>
              </button>
            </div>

            {/* Ambient Sound Trigger */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleAmbientSound}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all border ${
                  isAmbientPlaying
                    ? 'bg-teal-500 text-slate-950 border-teal-400 font-semibold shadow-md'
                    : 'bg-slate-800 text-teal-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <Music className={`w-4 h-4 ${isAmbientPlaying ? 'animate-bounce' : ''}`} />
                <span>{isAmbientPlaying ? 'Đang phát Lo-Fi Studio (Tắt)' : 'Bật nhạc Lo-Fi phòng thu'}</span>
              </button>
            </div>

          </div>

          {/* Center Stage: Studio Monitor & Visualizer */}
          <div className="grid lg:grid-cols-12 gap-8 my-8 items-center">
            
            {/* Visualizer & Mic graphic (Col 7) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative rounded-2xl bg-slate-900 border border-slate-800 p-4 overflow-hidden">
                <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                    <span>Màn hình hiển thị sóng âm Master (Waveform Monitor)</span>
                  </div>
                  <span className="font-mono text-teal-400">48.0 kHz / 24-bit</span>
                </div>
                
                {/* Real-time Oscilloscope Canvas */}
                <div className="relative h-44 w-full flex items-center justify-center">
                  <canvas
                    ref={canvasRef}
                    width={600}
                    height={176}
                    className="w-full h-full object-cover"
                  />
                  {/* Studio Slogan overlay */}
                  <div className="absolute bottom-2 right-3 pointer-events-none">
                    <span className="text-[11px] font-agbalumo text-teal-400/40 tracking-wider">ULIS Connect Podcast</span>
                  </div>
                </div>

                {/* Sub info */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800/80">
                  <span>Phòng thu cách âm Tòa A6</span>
                  <span>Thiết bị: Condenser PodMic & Focusrite Soundcard</span>
                </div>
              </div>

              {/* Mic Testing interactive widget */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleMicTest}
                    className={`p-3 rounded-xl transition-all ${
                      isMicTesting
                        ? 'bg-teal-500 text-slate-950 font-bold shadow-lg shadow-teal-500/20'
                        : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    {isMicTesting ? <Mic className="w-5 h-5 animate-pulse" /> : <MicOff className="w-5 h-5" />}
                  </button>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Kiểm tra Micro thực tế</h4>
                    <p className="text-xs text-slate-400">
                      {isMicTesting ? 'Nói vào mic của bạn để thấy âm lượng đo đạc' : 'Nhấn nút để thử micro trước buổi thu'}
                    </p>
                  </div>
                </div>

                {/* VU Meter */}
                <div className="w-full sm:w-48 space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>-40dB</span>
                    <span>-12dB</span>
                    <span className="text-red-400">0dB CLIP</span>
                  </div>
                  <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-700 flex gap-0.5">
                    <div 
                      className={`h-full rounded-full transition-all duration-75 ${
                        micLevel > 80 ? 'bg-red-500' : micLevel > 50 ? 'bg-amber-400' : 'bg-teal-400'
                      }`}
                      style={{ width: `${isMicTesting ? micLevel : 10}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Studio Equipment Specs & Notes (Col 5) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-5 space-y-3.5">
                <div className="flex items-center gap-2 text-teal-300 text-sm font-semibold">
                  <Sliders className="w-4 h-4" />
                  <span>Tiêu chuẩn trang bị phòng thu ULIS Connect</span>
                </div>
                
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                    <span><strong>Không gian:</strong> Phòng thu tiêu chuẩn cách âm tại Tầng 3 - Tòa A6, ánh sáng dịu nhẹ chống mỏi mắt.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                    <span><strong>Thu âm:</strong> Micro chuyên dụng Rode PodMic định hướng Cardioid khử tạp âm ngoại cảnh.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                    <span><strong>Kiểm âm:</strong> Tai nghe Monitoring Audio Technica M40x đảm bảo giọng nói chân thực.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                    <span><strong>Bảo trợ chuyên môn:</strong> Cố vấn nội dung bởi Trung tâm UPC & Khoa Tâm lý - GD Khai phóng.</span>
                  </li>
                </ul>

                <div className="pt-2 border-t border-slate-800 text-[11px] text-teal-200/70 italic">
                  * Mỗi buổi thu âm gồm tối đa 4 người (Host, Khách mời, Kỹ thuật viên, Hậu cần) theo đúng dự toán kinh phí.
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Mixer Console (4-Channel Hardware Board Simulation) */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-teal-400" />
                <span>Bàn Điều Khiển Âm Thanh (4-Channel Studio Mixer)</span>
              </h3>
              <span className="text-xs text-slate-500 font-mono">Analog / USB Multi-track Simulation</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* Channel 1: Host Mic */}
              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col items-center">
                <span className="text-xs font-bold text-teal-400 mb-1">CH 1: HOST MIC</span>
                <span className="text-[10px] text-slate-400 mb-3">Hiền Anh / Phương Anh</span>
                
                {/* Volume slider */}
                <div className="h-32 flex items-center justify-center my-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ch1Mute ? 0 : ch1Volume}
                    onChange={(e) => setCh1Volume(Number(e.target.value))}
                    disabled={ch1Mute}
                    className="w-24 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-400 -rotate-90"
                  />
                </div>
                
                <div className="text-xs font-mono text-slate-300 mt-2 mb-2">
                  {ch1Mute ? 'MUTE' : `${ch1Volume}%`}
                </div>
                
                <button
                  onClick={() => setCh1Mute(!ch1Mute)}
                  className={`w-full py-1 text-[11px] font-semibold rounded-lg transition-colors ${
                    ch1Mute ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {ch1Mute ? 'Muted' : 'Mute'}
                </button>
              </div>

              {/* Channel 2: Guest Mic */}
              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col items-center">
                <span className="text-xs font-bold text-blue-400 mb-1">CH 2: GUEST MIC</span>
                <span className="text-[10px] text-slate-400 mb-3">Chuyên gia / Sinh viên</span>
                
                {/* Volume slider */}
                <div className="h-32 flex items-center justify-center my-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ch2Mute ? 0 : ch2Volume}
                    onChange={(e) => setCh2Volume(Number(e.target.value))}
                    disabled={ch2Mute}
                    className="w-24 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-400 -rotate-90"
                  />
                </div>
                
                <div className="text-xs font-mono text-slate-300 mt-2 mb-2">
                  {ch2Mute ? 'MUTE' : `${ch2Volume}%`}
                </div>
                
                <button
                  onClick={() => setCh2Mute(!ch2Mute)}
                  className={`w-full py-1 text-[11px] font-semibold rounded-lg transition-colors ${
                    ch2Mute ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {ch2Mute ? 'Muted' : 'Mute'}
                </button>
              </div>

              {/* Channel 3: Music / Ambient */}
              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col items-center">
                <span className="text-xs font-bold text-amber-400 mb-1">CH 3: LO-FI / BGM</span>
                <span className="text-[10px] text-slate-400 mb-3">Nhạc nền & Hiệu ứng</span>
                
                {/* Volume slider */}
                <div className="h-32 flex items-center justify-center my-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ch3Mute ? 0 : ch3Volume}
                    onChange={(e) => setCh3Volume(Number(e.target.value))}
                    disabled={ch3Mute}
                    className="w-24 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-400 -rotate-90"
                  />
                </div>
                
                <div className="text-xs font-mono text-slate-300 mt-2 mb-2">
                  {ch3Mute ? 'MUTE' : `${ch3Volume}%`}
                </div>
                
                <button
                  onClick={() => setCh3Mute(!ch3Mute)}
                  className={`w-full py-1 text-[11px] font-semibold rounded-lg transition-colors ${
                    ch3Mute ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {ch3Mute ? 'Muted' : 'Mute'}
                </button>
              </div>

              {/* Channel 4: Master Output */}
              <div className="rounded-2xl bg-slate-900 border border-teal-500/30 p-4 flex flex-col items-center">
                <span className="text-xs font-bold text-emerald-400 mb-1">MASTER GAIN</span>
                <span className="text-[10px] text-slate-400 mb-3">Âm lượng tổng đầu ra</span>
                
                {/* Volume slider */}
                <div className="h-32 flex items-center justify-center my-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={masterVolume}
                    onChange={(e) => setMasterVolume(Number(e.target.value))}
                    className="w-24 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400 -rotate-90"
                  />
                </div>
                
                <div className="text-xs font-mono text-slate-300 mt-2 mb-2">
                  {masterVolume}%
                </div>
                
                <div className="w-full py-1 text-[11px] font-semibold rounded-lg bg-teal-500/20 text-teal-300 text-center border border-teal-500/30">
                  Live Master
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
