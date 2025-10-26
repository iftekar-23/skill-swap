import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import Profile from "../Pages/Profile";



const router = createBrowserRouter([
    {
        path:'/',
        element:<HomeLayout></HomeLayout>,
        children:([
            {
                index:true,
                element:<Home></Home>,
                loader: () => fetch('../skills.json').then(res => res.json())
            },
            {
                path:'/profile',
                element:<Profile></Profile>
            }
        ])
    },
])

export default router