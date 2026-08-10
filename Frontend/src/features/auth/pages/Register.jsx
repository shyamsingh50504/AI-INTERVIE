import React  from "react";

import { useNavigate,Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Atom } from "react-loading-indicators";




const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState(""); 

   const { loading, handleRegister } = useAuth();


  const handleSubmit =  async (e) => {
    e.preventDefault();
    await handleRegister({
      username,
      email,
      password,
    }); 

   
    // 👉 success ke baad redirect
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
      <div className="Register-container">
        <h1>Register Page</h1>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username:</label>
            <input

              onChange={(e) => setUsername(e.target.value)}
              type="text"
              id="username"
              name="username"
              placeholder="Enter Username"
              autoComplete="username"   // ✅ fixed
              required
            />

            <label htmlFor="email">Email:</label>
            <input
             onChange={(e) => setEmail(e.target.value)}
              type="email"
              name="email"
              placeholder="Enter email"
              autoComplete="email"
              required
            />

            <label htmlFor="password">Password:</label>
            <input
             onChange={(e) => setPassword(e.target.value)}
              id="password"
              placeholder="Enter your password"
              required
              type="password"
              name="password"
              autoComplete="new-password" // ✅ better for register
            />
          </div>

          <button type="submit" className="button primary-button">
            Submit
          </button>
        </form>
        <p>
          Already have an account?
          <Link to="/login">Login here</Link   >


          
           
          
        </p>
      </div>
    </main>
  );
};

export default Register;