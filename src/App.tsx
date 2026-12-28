import React, { useState, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { FloatingContact } from './components/FloatingContact';

// Eager load HomePage for instant initial paint; lazy-split secondary routes
import { HomePage } from './pages/HomePage';
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const FacilitiesPage = lazy(() => import('./pages/FacilitiesPage').then((m) => ({ default: m.FacilitiesPage })));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage').then((m) => ({ default: m.ProgramsPage })));
const TrainersPage = lazy(() => import('./pages/TrainersPage').then((m) => ({ default: m.TrainersPage })));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage').then((m) => ({ default: m.CalculatorPage })));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage })));
const LocationPage = lazy(() => import('./pages/LocationPage').then((m) => ({ default: m.LocationPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const PricingPage = lazy(() => import('./pages/PricingPage').then((m) => ({ default: m.PricingPage })));

// Modals
import { JoinModal } from './components/Modals/JoinModal';
import { TrainerModal } from './components/Modals/TrainerModal';
import { ReviewsModal } from './components/Modals/ReviewsModal';
import { DirectionsModal } from './components/Modals/DirectionsModal';

function PageLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#080A10]" role="status" aria-label="Loading page">
      <div className="w-8 h-8 rounded-full border-2 border-[#08C9E8]/25 border-t-[#08C9E8] animate-spin" />
    </div>
  );
}

interface AnimatedAppContentProps {
  handleOpenJoin: (goal?: string) => void;
  setTrainerModalOpen: (open: boolean) => void;
  setDirectionsModalOpen: (open: boolean) => void;
  selectedGoal: string;
}

function AnimatedAppContent({
  handleOpenJoin,
  setTrainerModalOpen,
  setDirectionsModalOpen,
  selectedGoal,
}: AnimatedAppContentProps) {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      key={location.pathname}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <Suspense fallback={<PageLoadingFallback />}>
        <Routes location={location}>
          <Route
            path="/"
            element={
              <HomePage
                onOpenJoin={handleOpenJoin}
                onOpenTrainer={() => setTrainerModalOpen(true)}
                onOpenDirections={() => setDirectionsModalOpen(true)}
              />
            }
          />
          <Route
            path="/about"
            element={
              <AboutPage
                onOpenJoin={handleOpenJoin}
                onOpenDirections={() => setDirectionsModalOpen(true)}
              />
            }
          />
          <Route
            path="/facilities"
            element={
              <FacilitiesPage
                onOpenJoin={handleOpenJoin}
                onOpenDirections={() => setDirectionsModalOpen(true)}
              />
            }
          />
          <Route
            path="/programs"
            element={
              <ProgramsPage
                onOpenJoin={handleOpenJoin}
                onOpenTrainer={() => setTrainerModalOpen(true)}
              />
            }
          />
          <Route
            path="/trainers"
            element={
              <TrainersPage
                onOpenTrainer={() => setTrainerModalOpen(true)}
                onOpenJoin={handleOpenJoin}
              />
            }
          />
          <Route
            path="/calculator"
            element={<CalculatorPage onOpenJoin={handleOpenJoin} />}
          />
          <Route
            path="/reviews"
            element={<ReviewsPage onOpenJoin={handleOpenJoin} />}
          />
          <Route
            path="/location"
            element={
              <LocationPage
                onOpenDirections={() => setDirectionsModalOpen(true)}
                onOpenJoin={handleOpenJoin}
              />
            }
          />
          <Route
            path="/pricing"
            element={<PricingPage onOpenJoin={handleOpenJoin} />}
          />
          <Route
            path="/contact"
            element={
              <ContactPage
                initialGoal={selectedGoal}
                onOpenDirections={() => setDirectionsModalOpen(true)}
              />
            }
          />
          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </motion.div>
  );
}

export default function App() {
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [trainerModalOpen, setTrainerModalOpen] = useState(false);
  const [reviewsModalOpen, setReviewsModalOpen] = useState(false);
  const [directionsModalOpen, setDirectionsModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<string>('Strength Training');

  const handleOpenJoin = (goal?: string) => {
    if (goal) setSelectedGoal(goal);
    setJoinModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-[#080A10] text-zinc-100 flex flex-col antialiased selection:bg-[#08C9E8] selection:text-[#080A10]">
          {/* Sticky Header Navigation with active page links */}
          <Navbar
            onOpenJoin={() => handleOpenJoin()}
            onOpenTrainer={() => setTrainerModalOpen(true)}
            onOpenDirections={() => setDirectionsModalOpen(true)}
          />

          {/* Dedicated Page Routes with lazy code-splitting & crisp fade/slide transition */}
          <main className="flex-1 pb-20 md:pb-0">
            <AnimatedAppContent
              handleOpenJoin={handleOpenJoin}
              setTrainerModalOpen={setTrainerModalOpen}
              setDirectionsModalOpen={setDirectionsModalOpen}
              selectedGoal={selectedGoal}
            />
          </main>

          {/* Universal Footer */}
          <Footer />

          {/* Mobile Sticky Quick Action Bar */}
          <MobileStickyBar
            onOpenJoin={() => handleOpenJoin()}
            onOpenDirections={() => setDirectionsModalOpen(true)}
          />

          {/* Floating WhatsApp Action Button */}
          <FloatingContact />

          {/* Global Interactive Modals */}
          <JoinModal
            isOpen={joinModalOpen}
            onClose={() => setJoinModalOpen(false)}
            initialGoal={selectedGoal}
          />

          <TrainerModal
            isOpen={trainerModalOpen}
            onClose={() => setTrainerModalOpen(false)}
          />

          <ReviewsModal
            isOpen={reviewsModalOpen}
            onClose={() => setReviewsModalOpen(false)}
          />

          <DirectionsModal
            isOpen={directionsModalOpen}
            onClose={() => setDirectionsModalOpen(false)}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
