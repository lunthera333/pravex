"use client";

import { useEffect, useState } from "react";
import { onboardingSteps } from "./onboardingSteps";
import OnboardingCard from "./OnboardingCard";

type Rect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

type CardPosition = {
  top: number;
  left: number;
};

export default function OnboardingOverlay() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isOpen, setIsOpen] = useState(true);
  const [rect, setRect] = useState<Rect | null>(null);
  const [cardPosition, setCardPosition] = useState<CardPosition>({
    top: 32,
    left: 32,
  });

  const step = onboardingSteps[currentStep];

  useEffect(() => {
    const updateRect = () => {
      const target = document.querySelector(
        `[data-onboarding="${step.target}"]`
      ) as HTMLElement | null;

      if (!target) return;

      const r = target.getBoundingClientRect();

      const nextRect = {
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
      };

      setRect(nextRect);

      const allTargets = document.querySelectorAll("[data-onboarding]");
      allTargets.forEach((el) => {
        (el as HTMLElement).style.position = "relative";
        (el as HTMLElement).style.zIndex = "50";
      });

      target.style.zIndex = "60";

      const cardWidth = 390;
      const cardHeight = 250;
      const gap = 20;
      const padding = 20;

      let top = 32;
      let left = 32;

      switch (step.placement) {
        case "right":
          top = nextRect.top + nextRect.height / 2 - cardHeight / 2;
          left = nextRect.left + nextRect.width + gap;
          break;

        case "left":
          top = nextRect.top + nextRect.height / 2 - cardHeight / 2;
          left = nextRect.left - cardWidth - gap;
          break;

        case "bottom-right":
          top = nextRect.top + nextRect.height + gap;
          left = nextRect.left + nextRect.width - cardWidth;
          break;

        default:
          top = 32;
          left = 32;
      }

      const maxLeft = window.innerWidth - cardWidth - padding;
      const maxTop = window.innerHeight - cardHeight - padding;

      left = Math.max(padding, Math.min(left, maxLeft));
      top = Math.max(padding, Math.min(top, maxTop));

      setCardPosition({ top, left });
    };

    updateRect();
    window.addEventListener("resize", updateRect);

    return () => {
      window.removeEventListener("resize", updateRect);

      const allTargets = document.querySelectorAll("[data-onboarding]");
      allTargets.forEach((el) => {
        (el as HTMLElement).style.zIndex = "50";
      });
    };
  }, [step]);

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <>
      <div className="absolute inset-0 z-40 bg-black/70 backdrop-blur-sm transition-all duration-500" />

      {rect && (
        <div
          className="pointer-events-none fixed z-[55] rounded-[28px] border border-white/20 shadow-[0_0_0_9999px_rgba(0,0,0,0.68),0_0_0_1px_rgba(255,255,255,0.08),0_20px_60px_rgba(0,0,0,0.45)] transition-all duration-500 ease-out"
          style={{
            top: rect.top - 8,
            left: rect.left - 8,
            width: rect.width + 16,
            height: rect.height + 16,
          }}
        />
      )}

      <OnboardingCard
        step={step.step}
        title={step.title}
        text={step.text}
        current={currentStep}
        total={onboardingSteps.length}
        top={cardPosition.top}
        left={cardPosition.left}
        onNext={handleNext}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}