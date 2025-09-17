import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }
    const res = await login({ email, password, rememberMe });

    if (res.success === false) {
      setError(res.message);
    } else {
      setError(null);
    }

    if (res?.email) {
      navigate("/"); 
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 ">
      <div className="w-full max-w-md bg-white shadow-xl rounded-3xl p-8 space-y-6 mt-16  ">
        {/* Logo / Heading */}
        <div className="text-center">
          {/* <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-500 via-black to-indigo-500 text-transparent bg-clip-text">🛒 ProductsBank</h1> */}
          <img src="/logo.png" className="h-14 p-2 ml-16" alt="" />
          <p className="text-gray-700 mt-4 text-sm">Login to continue shopping</p>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="form-checkbox text-black"
              />
              <span>Remember Me</span>
            </label>
            <a href="#" className="text-gray-700 hover:underline">
              Forgot Password?
            </a>
          </div>
        </div>

        {/* Error Message */}
        {error && <div className="text-red-500 text-sm">{error}</div>}

        {/* Login Button */}
        <button  
          onClick={handleLogin}
          className="w-full bg-blue-400 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-md transition"
        >
          
          Log In
        </button>

        {/* Divider */}
        <div className="flex items-center justify-center space-x-3">
          <hr className="flex-1 border-gray-300" />
          <span className="text-sm text-gray-400">or continue with</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Social Logins */}
        <div className="flex justify-center gap-4">
          <img className="w-8 h-8 cursor-pointer" src="google.png" alt="Google" />
          <img className="w-8 h-8 cursor-pointer" src="fb.png" alt="Facebook" />
          <img className="w-8 h-8 cursor-pointer" src="apple.png" alt="Apple" />
        </div>

        {/* Signup Redirect */}
        <p className="text-sm text-gray-600 text-center">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 font-medium hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
