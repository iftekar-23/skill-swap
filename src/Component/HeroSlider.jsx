import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import img1 from "../assets/images.png";
import img2 from "../assets/images-(1).png";
import img3 from "../assets/sigmund-Zi0GmYPm88M-unsplash.png";

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Learn. Teach. Grow.",
      subtitle: "Join SkillSwap — exchange your skills and discover new passions.",
      image: img1,
      btnText: "Get Started",
    },
    {
      id: 2,
      title: "Share Your Expertise",
      subtitle: "Turn your knowledge into opportunity by teaching others what you love.",
      image: img2,
      btnText: "Become a Mentor",
    },
    {
      id: 3,
      title: "Learn Anytime, Anywhere",
      subtitle: "Discover online and local learning sessions across categories.",
      image: img3,
      btnText: "Explore Skills",
    },
  ];

  return (
    <div className="pt-[80px] flex justify-center">
      {/* Desktop → fixed width (70%) | Mobile → full width */}
      <div className="w-full lg:max-w-[70%] xl:max-w-[65%] mx-auto">

        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500 }}
          loop
          effect="fade"
          className="w-full h-[60vh] sm:h-[65vh] md:h-[70vh] rounded-xl overflow-hidden shadow-lg"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div
                className="relative w-full h-full bg-center bg-cover bg-no-repeat flex items-center justify-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative text-center text-white max-w-2xl mx-auto px-6 py-5 backdrop-blur-sm bg-white/10 rounded-xl shadow-lg border border-white/20">
                  <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4">
                    {slide.title}
                  </h1>
                  <p className="text-sm md:text-lg opacity-90 mb-6">
                    {slide.subtitle}
                  </p>
                  <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold hover:scale-105 transition">
                    {slide.btnText}
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </div>
  );
};

export default HeroSlider;
