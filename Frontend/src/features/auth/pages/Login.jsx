import React from "react";
import "../auth.form.scss";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Atom } from "react-loading-indicators";
import  {useNavigate}  from "react-router-dom";


const Login = () => {

    const { loading, handleLogin } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        await handleLogin({
            email,
            password,
        });

            navigate("/");
    };
   if (loading) {

   return (
      <main>

         <Atom
            color="#32cd32"
            size="large"
            text="loading"
            textColor=""
         />

      </main>
   );
}

    return (
        <main>
            <div className="login-container">

                <h1>Login Page</h1>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">

                        <label htmlFor="email">Email:</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <label htmlFor="password">Password:</label>

                        <input
                            id="password"
                            placeholder="Enter your password"
                            required
                            type="password"
                            name="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                    </div>

                    <button
                        type="submit"
                        className="button primary-button"
                    >
                        {loading ? "Loading..." : "Submit"}
                    </button>

                </form>

                <p>
                    don't have an account?
                    <Link to="/register"> register here</Link>
                </p>

            </div>
        </main>
    );
};

export default Login;