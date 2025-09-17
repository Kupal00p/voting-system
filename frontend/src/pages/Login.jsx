import { motion } from 'framer-motion';
import { useState } from 'react';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    console.log('Login attempt:', { username, password, keepSignedIn });
    // Handle login logic here
  }

  return (
    <div className="min-h-screen bg-royal-blue flex flex-col">
      {/* Navigation */}
      <nav className="shadow-lg">
        <div className="px-8 py-4" style={{backgroundColor: '#0C2C85'}}>
          <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center">
              <span className="text-white text-3xl font-light tracking-wider">DYCI</span>
              <span className="text-white text-3xl ml-2 font-bold tracking-wider">E.V.O.T.E</span>
            </div>
            <div className="flex space-x-12 text-white text-lg">
              <a href="/" className="hover:text-blue-200 transition-colors duration-200 font-medium">Home</a>
              <a href="/features" className="hover:text-blue-200 transition-colors duration-200 font-medium">Features</a>
              <a href="/about" className="hover:text-blue-200 transition-colors duration-200 font-medium">About</a>
              <a href="/login" className="hover:text-blue-200 transition-colors duration-200 font-medium border-b-2 border-white pb-1">Login</a>
            </div>
          </div>
        </div>
        <div className="h-3" style={{backgroundColor: '#051B4A'}}></div>
      </nav>

      {/* Main Content */}
      <div className="flex-grow flex items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-light-gold p-8 rounded-3xl shadow-xl w-full max-w-md"
        >
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-black mb-1">sign in to</h1>
            <h2 className="text-2xl font-bold text-black">DYCI E.V.O.T.E</h2>
          </div>

          <div className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 border-none rounded-md bg-white shadow-sm text-dark-navy placeholder-gray-400"
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border-none rounded-md bg-white shadow-sm text-dark-navy placeholder-gray-400"
              />
            </div>

            <div className="flex items-center justify-between text-sm pt-2">
              <label className="flex items-center text-black cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={keepSignedIn}
                  onChange={(e) => setKeepSignedIn(e.target.checked)}
                  className="mr-2 rounded w-4 h-4" 
                />
                <span>Keep me Signed In</span>
              </label>
              <button 
                type="button"
                onClick={() => console.log('Forgot password clicked')}
                className="text-black hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-royal-blue text-white py-4 px-6 rounded-full text-lg font-semibold hover:bg-dark-navy transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg mt-6"
            >
              Login
            </button>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-golden-yellow py-3">
        <div className="container mx-auto text-center text-white flex items-center justify-center">
          <span className="bg-white text-golden-yellow rounded-full w-5 h-5 flex items-center justify-center mr-2 text-xs font-bold">
            ©
          </span>
          <span className="text-sm font-medium">2025 DYCI EVOTE. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default Login;