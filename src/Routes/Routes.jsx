import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import Profile from "../Pages/Profile";
import SkillDetails from "../Pages/SkillDetails";



const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout></HomeLayout>,
        children: ([
            {
                index: true,
                element: <Home></Home>,
                loader: () => fetch('../skills.json').then(res => res.json())
            },
            {
                path: '/profile',
                element: <Profile></Profile>
            },
            {
                path: "/skills/:skillId",
                element:<SkillDetails></SkillDetails>,
            },
        ])
    },
])

export default router