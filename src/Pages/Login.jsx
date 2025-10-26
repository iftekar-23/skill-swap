import React, { useContext, useRef, useState } from 'react';
import { Form, Link, useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {
    const [error, setError] = useState("");
    const { Signin, googleSignIn } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const emailRef = useRef();

    const from = location.state?.from || "/";
    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        // console.log({ email, password });
        Signin(email, password)
            .then((result) => {
                toast.success("successfully Login")
                const user = result.user;
                // console.log(user);
                navigate(from, { replace: true });;
            })
            .catch((error) => {
                const errorCode = error.code;
                toast.error("Something wrong")
                setError(errorCode);
            });
    };


    const handleGoogleLogin = () => {
        googleSignIn()
            .then((result) => {
                // console.log(result)
                toast.success("Logged in with Google!");
                navigate(location.state?.from || "/");
            })
            .catch((error) => {
                console.error(error);
                toast.error("Google Login Failed!");
            });
    };

     const handleForgotPassword = () => {
        const email = emailRef.current.value; 
        navigate("/auth/forget-password", { state: { email } });
    };

    return (
        <div className="flex justify-center min-h-screen items-center">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className="font-semibold text-2xl text-center">
                    Login your account
                </h2>
                <form onSubmit={handleLogin} className="card-body">
                    <fieldset className="fieldset">
                        {/* email  */}
                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input"
                            placeholder="Email"
                            ref={emailRef}
                            required
                        />
                        {/* passowrd  */}
                        <label className="label">Password</label>
                        <input
                            name="password"
                            type="password"
                            className="input"
                            placeholder="Password"
                            required
                        />
                         <div>
                            <button
                                type="button"
                                className="link link-hover text-blue-600"
                                onClick={handleForgotPassword}
                            >
                                Forgot password?
                            </button>
                        </div>

                        {error && <p className="text-red-400 text-xs">{error}</p>}

                        <button type="submit" className="btn btn-neutral mt-4">
                            Login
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
                            Dont’t Have An Account ?{" "}
                            <Link className="text-secondary" to="/auth/register">
                                Register
                            </Link>
                        </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};
export default Login;