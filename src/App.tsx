import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import {
  JourneyPageId,
  getPageMeta,
  parsePageFromSearch,
} from './data/birthdayJourney';
import { FloralBackdrop } from './components/artwork/BlueSpiderLily';
import { HomePage } from './components/pages/HomePage';
import { PasswordLockPage } from './components/pages/PasswordLockPage';
import { BloomPage } from './components/pages/BloomPage';
import { CakePage } from './components/pages/CakePage';
import { CocoonPage } from './components/pages/CocoonPage';
import { ButterflyJourneyPage } from './components/pages/ButterflyJourneyPage';
import { EnvelopeCoverPage } from './components/pages/EnvelopeCoverPage';
import { OpenLetterPage } from './components/pages/OpenLetterPage';
import { FinalPage } from './components/pages/FinalPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<JourneyPageId>(() =>
    parsePageFromSearch(typeof window !== 'undefined' ? window.location.search : '')
  );
  const prefersReducedMotion = useReducedMotion();

  const navigateTo = useCallback((page: JourneyPageId) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const url = new URL(window.location.href);
      if (page === 1) {
        url.searchParams.delete('page');
      } else {
        url.searchParams.set('page', String(page));
      }
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  useEffect(() => {
    const meta = getPageMeta(currentPage);
    document.title =
      currentPage === 1
        ? 'Happy Birthday Aparajita'
        : currentPage === 9
          ? "Aparajita's Birthday"
          : `${meta.title} — Aparajita's Birthday`;
  }, [currentPage]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-current-page={currentPage}
        className="relative min-h-svh w-full flex flex-col overflow-x-hidden text-[#0B346B]"
      >
        <FloralBackdrop />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.992 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.992 }}
            transition={{ duration: 0.65, ease: [0.42, 0, 0.58, 1] }}
            className="flex-1 min-h-0 flex flex-col w-full"
          >
            {currentPage === 1 && (
              <HomePage onContinue={() => navigateTo(2)} />
            )}
            {currentPage === 2 && (
              <PasswordLockPage onUnlock={() => navigateTo(3)} />
            )}
            {currentPage === 3 && (
              <BloomPage onComplete={() => navigateTo(4)} />
            )}
            {currentPage === 4 && (
              <CakePage onComplete={() => navigateTo(5)} />
            )}
            {currentPage === 5 && (
              <CocoonPage onComplete={() => navigateTo(6)} />
            )}
            {currentPage === 6 && (
              <ButterflyJourneyPage onComplete={() => navigateTo(7)} />
            )}
            {currentPage === 7 && (
              <EnvelopeCoverPage onOpenLetter={() => navigateTo(8)} />
            )}
            {currentPage === 8 && (
              <OpenLetterPage
                onBackToEnvelope={() => navigateTo(7)}
                onProceedToFinal={() => navigateTo(9)}
              />
            )}
            {currentPage === 9 && <FinalPage />}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
