import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import img1 from '../assets/images.png';
import img2 from '../assets/images-(1).png';
import img3 from '../assets/sigmund-Zi0GmYPm88M-unsplash.png';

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
            subtitle: "Discover online and local learning sessions across different categories.",
            image: img3,
            btnText: "Explore Skills",
        },
    ];

    return (
        <div className="relative w-full pt-[70px]" data-aos="fade-up">
            <Swiper
                modules={[Navigation, Pagination, Autoplay, EffectFade]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop
                effect="fade"
                className="w-full h-[70vh] md:h-[80vh] rounded-2xl overflow-hidden"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div
                            className="relative w-full h-full bg-cover bg-center flex items-center justify-center"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            
                            <div className="absolute inset-0 bg-black bg-opacity-60"></div>

                            <div className="relative text-center text-white max-w-2xl px-4 sm:px-6 md:px-8 flex flex-col justify-center h-full">
                                <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 drop-shadow-lg">
                                    {slide.title}
                                </h1>
                                <p className="text-xs sm:text-sm md:text-base lg:text-lg mb-4 sm:mb-5 md:mb-6 opacity-90">
                                    {slide.subtitle}
                                </p>
                                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 sm:px-5 md:px-6 py-2 sm:py-3 md:py-3 rounded-lg shadow-md transition-transform transform hover:scale-105 self-center text-xs sm:text-sm md:text-base">
                                    {slide.btnText}
                                </button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default HeroSlider;
