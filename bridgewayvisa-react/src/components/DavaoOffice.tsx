import { useState, useEffect } from "react";
import davaoBranchOffice from "../assets/ourOffice/Davao/DAVAO BRANCH OFFICE - 1.jpeg";
import davaoBranchOffice2 from "../assets/ourOffice/Davao/DAVAO BRANCH OFFICE - 2.jpg";
import davaoBranchOffice3 from "../assets/ourOffice/Davao/DAVAO BRANCH OFFICE - 3.jpg";

const slides = [
  {
    src: davaoBranchOffice,
    alt: "Davao Office Front",
  },
  {
    src: davaoBranchOffice2,
    alt: "Davao Office Workspace",
  },
  {
    src: davaoBranchOffice3,
    alt: "Davao Office Interior",
  },
];

export default function DavaoOffice() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const moveSlide = (dir: number) => {
    setCurrent((prev) => (prev + dir + slides.length) % slides.length);
  };

  return (
    <section
      id="davao-office"
      className="scroll-mt-20 h-auto w-full bg-zinc-950 text-white flex flex-col justify-center py-16 md:py-24 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-3xl md:text-4xl font-bold text-red-700 text-center mb-12 tracking-wide">
          Davao Office
        </h2>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Side: Image Slider */}
          <div className="lg:w-1/2 w-full flex flex-col items-center">
            <div className="relative w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl group border border-white/10 bg-zinc-900">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {slides.map((slide) => (
                  <img
                    key={slide.alt}
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-64 md:h-96 object-cover flex-shrink-0"
                  />
                ))}
              </div>
              <button
                onClick={() => moveSlide(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
                aria-label="Previous slide"
              >
                &#10094;
              </button>
              <button
                onClick={() => moveSlide(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
                aria-label="Next slide"
              >
                &#10095;
              </button>
            </div>
            <div className="flex gap-3 mt-8">
              {slides.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-3 rounded-full cursor-pointer transition-all duration-300 ${
                    i === current
                      ? "bg-red-700 w-8"
                      : "bg-zinc-700 w-3 hover:bg-red-400"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Side: Description Content */}
          <div className="lg:w-1/2 space-y-6">
            <div className="space-y-4 text-gray-400 leading-relaxed text-sm md:text-base">
              <p>
                Our <span className="text-white font-medium">Davao Office</span>{" "}
                brings Bridgeway Visa Travel Corporation's trusted visa and
                travel assistance services closer to clients in Davao City and
                across Mindanao. As part of our growing network of branches, it
                provides a convenient and accessible location where individuals
                and families can receive professional guidance on visa
                applications, documentation, and international travel
                requirements.
              </p>
              <p>
                With a strong commitment to personalized assistance and quality
                service, our Davao team is dedicated to helping clients navigate
                their travel plans with confidence, providing reliable support
                throughout every step of their journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
