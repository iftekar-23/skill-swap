import React from 'react';
import Navbar from '../Component/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Component/Footer';

const HomeLayout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar></Navbar>
            <main className="flex-grow mt-[70px] mb-[100px] px-4">
                <Outlet />
            </main>
            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;