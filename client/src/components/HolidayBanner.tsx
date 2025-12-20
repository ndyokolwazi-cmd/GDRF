import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    title: "HOLIDAY Closure",
    subtitle: "GLOBAL DISASTER RELIEF FOUNDATION",
    message: "DECEMBER 2025",
    detail: "Closed from December 19, 2025 13:00"
  },
  {
    id: 2,
    title: "HOLIDAY Closure",
    subtitle: "GLOBAL DISASTER RELIEF FOUNDATION",
    message: "JANUARY 2026",
    detail: "Open from January 5, 2026 8:00"
  },
  {
    id: 3,
    title: "HOLIDAY Closure",
    subtitle: "GLOBAL DISASTER RELIEF FOUNDATION",
    message: "We Wish you a Merry Christmas",
    detail: "and a Happy New Year!"
  }
];

export default function HolidayBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("holidayBannerDismissed");
    if (dismissed === "true") {
      setIsVisible(false);
    }
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isVisible]);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("holidayBannerDismissed", "true");
  };

  if (!isVisible) return null;

  const slide = slides[currentSlide];

  return (
    <div className="bg-gradient-to-r from-red-700 via-green-700 to-red-700 text-white py-2 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <div className="text-center animate-fade-in" key={slide.id}>
          <div className="flex flex-wrap items-center justify-center gap-x-2 text-sm md:text-base">
            <span className="font-bold">{slide.title}</span>
            <span className="hidden sm:inline">|</span>
            <span className="text-xs md:text-sm opacity-90">{slide.subtitle}</span>
          </div>
          <div className="text-xs md:text-sm mt-1">
            <span className="font-semibold">{slide.message}</span>
            {slide.detail && <span className="ml-2 opacity-90">{slide.detail}</span>}
          </div>
        </div>
        
        <button
          onClick={handleDismiss}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-1"
          aria-label="Dismiss banner"
          data-testid="button-dismiss-holiday-banner"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
      
      <div className="flex justify-center gap-1 mt-1">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentSlide ? "bg-white" : "bg-white/40"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            data-testid={`button-slide-${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
