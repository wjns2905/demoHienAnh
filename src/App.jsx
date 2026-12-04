import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import BenefitsSection from './components/BenefitsSection';
import PodcastRoom from './components/PodcastRoom';
import ConnectionWall from './components/ConnectionWall';
import BeyondScreen from './components/BeyondScreen';
import VoiceBox from './components/VoiceBox';
import VoiceBoxModal from './components/VoiceBoxModal';
import MiniPlayerBar from './components/MiniPlayerBar';
import Footer from './components/Footer';
import { podcastEpisodes } from './data/projectData';

function parseDuration(str) {
  const parts = str.split(':').map(Number);
  return (parts[0] || 0) * 60 + (parts[1] || 0);
}

export default function App() {
  const [selectedEp, setSelectedEp] = useState(podcastEpisodes[0]);
  const [detailEpisode, setDetailEpisode] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(parseDuration(podcastEpisodes[0].duration));
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [isMuted, setIsMuted] = useState(false);
  const [miniPlayerVisible, setMiniPlayerVisible] = useState(false);

  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);
  const [submittedCount, setSubmittedCount] = useState(0);

  const timerRef = useRef(null);
  const audioCtxRef = useRef(null);
  const gainNodeRef = useRef(null);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Gentle cozy warm ambient pad synthesizer via Web Audio API (no external audio dependency)
  const startWarmAmbience = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.value = isMuted ? 0 : 0.035;
        masterGain.connect(ctx.destination);

        // Warm Fmaj7 soothing pad frequencies
        [174.61, 220.0, 261.63, 329.63].forEach((freq) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = freq;
          osc.connect(masterGain);
          osc.start();
        });

        audioCtxRef.current = ctx;
        gainNodeRef.current = masterGain;
      } else if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.value = isMuted ? 0 : 0.035;
      }
    } catch (e) {}
  }, [isMuted]);

  const stopAudioEngines = useCallback(() => {
    clearInterval(timerRef.current);
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = 0;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend().catch(() => {});
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakEpisodeIntro = useCallback(
    (ep, rate, muted) => {
      if (!('speechSynthesis' in window) || muted) return;
      try {
        window.speechSynthesis.cancel();
        const text = `Đang phát ${ep.badge}: ${ep.title}. ${ep.transcriptPreview}`;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'vi-VN';
        utterance.rate = rate;
        utterance.volume = 0.85;
        window.speechSynthesis.speak(utterance);
      } catch (e) {}
    },
    []
  );

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopAudioEngines();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopAudioEngines]);

  // Update mute volume dynamically
  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = isPlaying && !isMuted ? 0.035 : 0;
    }
    if (isMuted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [isMuted, isPlaying]);

  const startPlaybackLoop = useCallback(
    (epDuration, rate) => {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= epDuration) {
            setIsPlaying(false);
            stopAudioEngines();
            return 0;
          }
          return prev + 1;
        });
      }, 1000 / rate);
    },
    [stopAudioEngines]
  );

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopAudioEngines();
    } else {
      setIsPlaying(true);
      setMiniPlayerVisible(true);
      startWarmAmbience();
      speakEpisodeIntro(selectedEp, playbackRate, isMuted);
      startPlaybackLoop(duration, playbackRate);
    }
  };

  const selectEpisode = (ep, autoPlay = false) => {
    const newDur = parseDuration(ep.duration);
    setSelectedEp(ep);
    setDuration(newDur);
    setCurrentTime(0);

    if (autoPlay) {
      setIsPlaying(true);
      setMiniPlayerVisible(true);
      startWarmAmbience();
      speakEpisodeIntro(ep, playbackRate, isMuted);
      startPlaybackLoop(newDur, playbackRate);
    } else {
      setIsPlaying(false);
      stopAudioEngines();
    }
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
  };

  const handleChangeRate = (rate) => {
    setPlaybackRate(rate);
    if (isPlaying) {
      startPlaybackLoop(duration, rate);
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const closeMiniPlayer = () => {
    setMiniPlayerVisible(false);
    setIsPlaying(false);
    stopAudioEngines();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EFE6] text-[#1F2421]">
      {/* Section 1: Sticky Header */}
      <Navbar onOpenVoiceModal={() => setVoiceModalOpen(true)} />

      <main className="flex-1">
        {/* Section 1: Hero Banner */}
        <Hero
          onOpenVoiceModal={() => setVoiceModalOpen(true)}
          selectedEp={selectedEp}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          isMuted={isMuted}
          onTogglePlay={togglePlay}
          onSeek={handleSeek}
          onToggleMute={toggleMute}
          formatTime={formatTime}
        />

        {/* Section 2: Về dự án (About ULIS Connect + Polaroid + 91.4%/67.2% Stats + 3 Values + 7 Team Members) */}
        <AboutSection />

        {/* Section 3: Lợi ích (Bento Grid 4 ô hiện đại) */}
        <BenefitsSection onOpenBookingModal={() => setRegistrationModalOpen(true)} />

        {/* Section 4: Các số Podcast (THE PODCAST ROOM) */}
        <PodcastRoom
          selectedEp={selectedEp}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          playbackRate={playbackRate}
          isMuted={isMuted}
          onSelectEpisode={selectEpisode}
          onTogglePlay={togglePlay}
          onSeek={handleSeek}
          onChangeRate={handleChangeRate}
          onToggleMute={toggleMute}
          formatTime={formatTime}
          detailEpisode={detailEpisode}
          setDetailEpisode={setDetailEpisode}
        />

        {/* Section 5: Cảm nhận ULISers & Chuyên gia (THE CONNECTION WALL + Separate 24h Impact Bar) */}
        <ConnectionWall onOpenVoiceModal={() => setVoiceModalOpen(true)} />

        {/* Beyond The Screen: Talkshow + Moments Together + Activity Registration Modal */}
        <BeyondScreen
          registrationModalOpen={registrationModalOpen}
          setRegistrationModalOpen={setRegistrationModalOpen}
        />

        {/* Section 6: Hòm thư lắng nghe (THE VOICE BOX) */}
        <VoiceBox
          onOpenVoiceModal={() => setVoiceModalOpen(true)}
          submittedCount={submittedCount}
        />
      </main>

      {/* Section 7: Liên hệ (3-Column Footer) */}
      <Footer />

      {/* Persistent Sticky Bottom Mini-Player */}
      <MiniPlayerBar
        visible={miniPlayerVisible}
        episode={selectedEp}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        isMuted={isMuted}
        onTogglePlay={togglePlay}
        onSeek={handleSeek}
        onToggleMute={toggleMute}
        onOpenEpisodeModal={(ep) => setDetailEpisode(ep)}
        onClose={closeMiniPlayer}
        formatTime={formatTime}
      />

      {/* Voice Box Interactive Confession Modal */}
      <VoiceBoxModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        onSubmittedSuccess={() => setSubmittedCount((c) => c + 1)}
      />
    </div>
  );
}
