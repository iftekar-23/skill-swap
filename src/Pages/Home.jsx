import React from 'react';
import HeroSlider from '../Component/HeroSlider';

const Home = () => {
    return (
        <div>
            <HeroSlider></HeroSlider>
            <div className="max-w-6xl mx-auto py-10 px-4">
                <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
                    Discover New Skills
                </h2>
                <p className="text-center text-gray-600 max-w-2xl mx-auto">
                    Browse through hundreds of unique skills offered by talented
                    individuals around the world. Learn something new or teach what you
                    love — that’s the spirit of SkillSwap!
                </p>
            </div>
        </div>
    );
};

export default Home;