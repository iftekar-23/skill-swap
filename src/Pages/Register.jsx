import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';


const Register = () => {

    const { createUser, setUser, updateUser, googleSignIn } = useContext(AuthContext)
    const navigate = useNavigate()
    const [error, setError] = useState("");

    const handleGoogleLogin = () => {
        googleSignIn()
            .then((result) => {
                // console.log(result);
                toast.success("Logged in with Google!");
                navigate("/");
            })
            .catch((error) => {
                console.error(error);
                toast.error("Google Login Failed!");
            });
    };

    const handleRegister = (e) => {
        e.preventDefault();

        const email = e.target.email.value;
        const name = e.target.name.value;
        const password = e.target.password.value;
        const photo = e.target.photo.value;
        // console.log({ name, email, password })

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

        if (!passwordRegex.test(password)) {
            setError(
                "Password must have at least one uppercase, one lowercase letter, and be at least 6 characters long."
            );
            return;
        }

        createUser(email, password)
            .then((result) => {
                const user = result.user;
                // console.log(user);
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photo });
                        navigate("/");
                    })
                    .catch((error) => {
                        console.log(error);
                        setUser(user);
                    });
            })
            .catch(err => console.log(err))

    }

    return (
        <div className="flex justify-center min-h-screen items-center">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-20">
                <h2 className="font-semibold text-2xl text-center">
                    Register your account
                </h2>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">
                        {/* Name  */}
                        <label className="label">Name</label>
                        <input
                            name="name"
                            type="text"
                            className="input"
                            placeholder="Name"
                            required
                        />



                        {/* Photo URl  */}
                        <label className="label">Photo URl </label>
                        <input
                            name="photo"
                            type="text"
                            className="input"
                            placeholder="Photo URl"

                        />

                        {/* email  */}
                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input"
                            placeholder="Email"
                            required
                        />

                        {/* password  */}
                        <label className="label">Password</label>
                        <input
                            name="password"
                            type="password"
                            className="input"
                            placeholder="Password"
                            required
                        />

                         {error && <p className="text-red-500 text-sm mt-1">{error}</p>}


                        <button type="submit" className="btn btn-neutral mt-4">
                            Register
                        </button>

                        <div className="divider">or</div>
                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            className="btn btn-outline btn-primary"
                        >
                            <img
                                src="https://www.svgrepo.com/show/475656/google-color.svg"
                                alt="Google"
                                className="w-5 h-5 mr-2"
                            />
                            Continue with Google
                        </button>

                        <p className="font-semibold text-center pt-5">
                            Allready Have An Account ?{" "}
                            <Link className="text-secondary" to="/auth/login">
                                Login
                            </Link>
                        </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Register;