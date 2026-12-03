import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Hero } from "@/components/Hero";
import { SelectedWorks } from "@/components/SelectedWorks";
import { Journal } from "@/components/Journal";
import { Explorations } from "@/components/Explorations";
import { Stats } from "@/components/Stats";
import { ContactFooter } from "@/components/ContactFooter";

let hasShownInitialLoader = false;

export default function Index() {
  const [isLoading, setIsLoading] = useState(!hasShownInitialLoader);
  const location = useLocation();

  const handleLoadComplete = () => {
    hasShownInitialLoader = true;
    setIsLoading(false);
  };

  useEffect(() => {
    if (!isLoading && location.hash) {
      const targetId = location.hash.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 80);
      }
    }
  }, [isLoading, location.hash]);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
      <main className="bg-bg text-text-primary">
        <Hero ready={!isLoading} />
        <SelectedWorks />
        <Journal />
        <Explorations />
        <Stats />
        <ContactFooter />
      </main>
    </>
  );
}
