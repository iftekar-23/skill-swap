import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import Profile from "../Pages/Profile";
import SkillDetails from "../Pages/SkillDetails";
import { AuthContext } from "../Provider/AuthProvider";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../Layouts/AuthLayout";
import PrivateRoute from "../Provider/PrivateRoute";
import ForgetPassword from "../Component/ForgetPassword";
import Loading from "../Pages/Loading";
import AllItems from "../Pages/AllItems";
import About from "../Pages/About";
import Contact from "../Pages/Contact";



const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout></HomeLayout>,
        children: ([
            {
                index: true,
                element: <Home></Home>,
                loader: () => fetch('../skills.json').then(res => res.json()),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: "/all-items",
                element: <AllItems />,
            },
            {
                path: "/about",
                element: <About />,
            },
            {
                path: "/contact",
                element: <Contact />,
            },
            {
                path: '/profile',
                element: <Profile></Profile>
            },
            {
                path: "/skills/:skillId",
                element: (
                    <PrivateRoute>
                        <SkillDetails></SkillDetails>
                    </PrivateRoute>
                ),
            },
        ])
    },
    {
        path: '/auth',
        element: <AuthLayout></AuthLayout>,
        children: ([
            {
                path: '/auth/login',
                element: <Login></Login>
            },
            {
                path: '/auth/register',
                element: <Register></Register>
            },
            {
                path: 'forget-password',
                element: <ForgetPassword />
            }
        ])
    },
])

export default router