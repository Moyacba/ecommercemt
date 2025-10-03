import React, { useState, useRef } from 'react';
import { ChevronDownIcon } from './icons';

interface CarouselSlide {
  title: string;
  subtitle: string;
  offer: string;
  image: string; // URL de la imagen
  className: string;
  link: string;
}

interface CarouselProps {
  slides: CarouselSlide[];
}

const Carousel: React.FC<CarouselProps> = ({ slides }) => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const touchStartX = useRef<number | null>(null);

  // Cambia de slide con animación
  const goTo = (idx: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 400); // Duración igual a la transición
    setCurrent((idx + slides.length) % slides.length);
  };

  // Swipe handlers para móvil
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 60) goTo(current - 1);
    if (delta < -60) goTo(current + 1);
    touchStartX.current = null;
  };

  return (
    <div className="w-full max-w-7xl mx-auto mb-8">
      <div
        className="relative bg-[#23294C] rounded-2xl overflow-hidden min-h-[220px] md:min-h-[300px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slides con animación */}
        <div
          className="flex transition-transform duration-400 ease-in-out"
          style={{
            width: `${slides.length * 100}%`,
            transform: `translateX(-${current * (100 / slides.length)}%)`,
          }}
        >
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className="w-full flex-shrink-0 flex items-center justify-between relative"
              style={{ width: `${100 / slides.length}%` }}
            >
              <button
                className="absolute  left-2 top-1/2 -translate-y-1/2 z-10 bg-core-secondary/80 hover:bg-core-secondary text-[#23294C] rounded-full p-2 shadow transition"
                onClick={() => goTo(current - 1)}
                aria-label="Anterior"
              >
                <ChevronDownIcon className="rotate-90 w-6 h-6" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-3 w-full h-[320px] sm:flex-row items-center justify-center sm:py-8 md:px-12">
                <div className="flex-1 text-center md:text-left col-span-2 px-10 pb-40">
                  <p className="text-md sm:text-lg lg:text-xl text-white/80 mb-2">{slide.subtitle}</p>
                  <h2 className="text-3xl sm:text-5xl lg:text-6xl pb-4 font-bold text-white drop-shadow">{slide.title}</h2>
                  <p className="text-md sm:text-xl lg:text-2xl text-core-secondary font-semibold">{slide.offer}</p>
                </div>
                <div className="flex -z-50 items-center justify-center relative col-span-1">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className={"absolute w-[280px] mb-40 sm:mb-20 sm:min-w-[300px] ratio-[1/1] " + slide.className}
                    draggable={false}
                  />
                </div>
              </div>
              <div className="flex gap-2 absolute bottom-4 md:bottom-10 left-1/2 -translate-x-1/2 md:left-28">
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        className={`w-3 h-3 rounded-full transition ${i === current ? 'bg-core-primary' : 'bg-gray-300'}`}
                        onClick={() => goTo(i)}
                        aria-label={`Ir al slide ${i + 1}`}
                      />
                    ))}
                  </div>
              <button
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-core-secondary/80 hover:bg-core-secondary text-[#23294C] rounded-full p-2 shadow transition"
                onClick={() => goTo(current + 1)}
                aria-label="Siguiente"
              >
                <ChevronDownIcon className="-rotate-90 w-6 h-6" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
