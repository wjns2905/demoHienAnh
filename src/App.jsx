import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PodcastPlayer from './components/PodcastPlayer';
import ConfessionBox from './components/ConfessionBox';
import BookingStudio from './components/BookingStudio';
import SurveySection from './components/SurveySection';
import ProjectAbout from './components/ProjectAbout';
import BudgetTable from './components/BudgetTable';
import Footer from './components/Footer';

export default function App() {
  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToConfession = () => {
    const el = document.getElementById('confession');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0F172A]">
      {/* Top Navigation */}
      <Navbar
        onOpenBooking={scrollToBooking}
        onOpenConfession={scrollToConfession}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenBooking={scrollToBooking}
          onOpenConfession={scrollToConfession}
        />

        {/* 1. Official Podcast Player (4 Episodes) */}
        <PodcastPlayer />

        {/* 2. Online Anonymous Confession Box & Wall of Voices */}
        <ConfessionBox />

        {/* 3. Physical Studio Booking (A6 3rd Floor) */}
        <BookingStudio />

        {/* 4. Empirical Survey & Data Insights */}
        <SurveySection />

        {/* 5. About Project, Team 14 & Dedicated Document Archive */}
        <ProjectAbout />

        {/* 6. Detailed Feasibility Budget Table */}
        <BudgetTable />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
