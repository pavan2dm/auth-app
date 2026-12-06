import axios from "../api/axios.js";
import { useEffect, useRef, useState} from "react";
import useAuth from "../api/hooks/useAuth.js";
import {Link, useLocation, useNavigate} from "react-router";

const SIGN_IN_URL = '/login';

const Login = () => {
    const { setAuth } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const userRef = useRef(null);
    const errorRef = useRef(null);

    const [user, setUser] = useState('');
    const [pwd, setPwd] = useState('');

    const [errorMsg, setErrorMsg] = useState('');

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
            const { roles,  accessToken } = response?.data;
            setAuth({ user, pwd, roles, accessToken });
            setUser('');
            setPwd('');
            navigate(from, { replace: true })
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

    return <section>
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
            Need an Account?<br />
            <span className="line">
                <Link to="/register">Sign Up</Link>
            </span>
        </p>
    </section>
}

export default Login;
