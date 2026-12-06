import axios from "../api/axios.js";
import {useContext, useEffect, useRef, useState} from "react";
import AuthContext from "../context/AuthProvider.jsx";

const SIGN_IN_URL = '/login';

const Login = () => {
    const { setAuth } = useContext(AuthContext);
    const userRef = useRef(null);
    const errorRef = useRef(null);

    const [user, setUser] = useState('');
    const [pwd, setPwd] = useState('');

    const [errorMsg, setErrorMsg] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        userRef.current.focus();
    }, [])

    useEffect(() => {
        setErrorMsg('');
    }, [user, pwd])

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            const response = await axios.post(
                SIGN_IN_URL,
                JSON.stringify({
                    userName: user,
                    security: pwd
                }),
                {
                    headers: { 'Content-Type': 'application/json' }
                });
            console.log(response);
            const { roles,  accessToken } = response?.data;
            setAuth({ user, pwd, roles, accessToken });
            setSuccess(true);
            setUser('');
            setPwd('');
        } catch (err) {
            console.log(err);
            if (!err?.response) {
                setErrorMsg('No Server Response');
            } else if (err.response?.status === 400) {
                setErrorMsg('Missing Username or Password');
            } else if (err.response?.status === 401) {
                setErrorMsg('Invalid Credentials');
            } else {
                setErrorMsg('Sign In Failed');
            }
            errorRef.current.focus();
        }
    }

    return (
        <>
            {success ? (
                <section>
                    <h1>You are Logged in!</h1>
                    <p>
                        <a href="#">Go to Home</a>
                    </p>
                </section>
            ) : (
                <section>
                    <p ref={errorRef}
                       className={errorMsg ? "error-msg" : "offscreen"}
                       aria-live="assertive"
                    >
                        {errorMsg}
                    </p>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="username">
                            Username:
                        </label>
                        <input
                            type="text"
                            id="username"
                            ref={userRef}
                            required
                            autoCapitalize="off"
                            value={user}
                            onChange={e => setUser(e.target.value)}
                        />
                        <label htmlFor="password">
                            Password:
                        </label>
                        <input
                            type="password"
                            id="password"
                            required
                            value={pwd}
                            onChange={e => setPwd(e.target.value)}
                        />
                        <button>Sign In</button>
                    </form>
                    <p>
                        Need an Account ?<br/>
                        <span className="line">
                            <a href="#">
                                Sign Up
                            </a>
                        </span>
                    </p>
                </section>
            )}
        </>
    )
}

export default Login;
