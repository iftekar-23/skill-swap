import React from 'react';
import HeroSlider from '../Component/HeroSlider';
import { useLoaderData } from 'react-router';
import PopularSkillCard from '../Component/PopularSkillCard';
import TopRatedProviders from '../Component/TopRatedProviders';
import HowItWorks from '../Component/HowItWorks';
import WhyChoose from '../Component/WhyChoose';

const Home = () => {

    const data = useLoaderData();
    // console.log(data)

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

            <div className="container mx-auto px-4 py-10">
                <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
                    Popular Skills
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                    {data.map((res) => (
                        <PopularSkillCard key={res.skillId} res={res} />
                    ))}
                </div>
            </div>

            <TopRatedProviders data={data}></TopRatedProviders>
            <div>
                <HowItWorks></HowItWorks>

                <WhyChoose></WhyChoose>
            </div>
        </div>
    );
};

export default Home;