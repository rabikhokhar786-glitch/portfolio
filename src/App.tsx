import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import Index from "@/pages/Index";
import Work from "@/pages/Work";
import WorkDetail from "@/pages/WorkDetail";
import Resume from "@/pages/Resume";
import JournalPage from "@/pages/JournalPage";
import JournalDetail from "@/pages/JournalDetail";

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
}

function PageTransitionWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransitionWrapper>
              <Index />
            </PageTransitionWrapper>
          }
        />
        <Route
          path="/work"
          element={
            <PageTransitionWrapper>
              <Work />
            </PageTransitionWrapper>
          }
        />
        <Route
          path="/work/:slug"
          element={
            <PageTransitionWrapper>
              <WorkDetail />
            </PageTransitionWrapper>
          }
        />
        <Route
          path="/resume"
          element={
            <PageTransitionWrapper>
              <Resume />
            </PageTransitionWrapper>
          }
        />
        <Route
          path="/journal"
          element={
            <PageTransitionWrapper>
              <JournalPage />
            </PageTransitionWrapper>
          }
        />
        <Route
          path="/journal/:slug"
          element={
            <PageTransitionWrapper>
              <JournalDetail />
            </PageTransitionWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnRoute />
      <Navbar />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
