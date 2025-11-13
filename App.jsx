import { useState, useCallback, useEffect } from 'react';
import './App.css';

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (numberAllowed) str += '0123456789';
    if (charAllowed) str += '*&%$#@{}[]~`';

    for (let i = 0; i < length; i++) {
      const charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
    setCopied(false); // reset copy state
  }, [length, numberAllowed, charAllowed]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // reset after 2s
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">
    <div className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-xl shadow-xl p-6 text-white">
      <h1 className="text-3xl font-bold text-center mb-6">Password Generator</h1>

      {/* Password Display */}
      <div className="bg-white text-black font-mono p-3 rounded-lg flex justify-between items-center mb-4 transition-all duration-300">
        <span className="truncate">{password}</span>
        <button
          onClick={copyToClipboard}
          className={`ml-2 px-3 py-1 rounded-lg text-sm font-semibold ${
            copied ? 'bg-green-500' : 'bg-indigo-600 hover:bg-indigo-700'
          } text-white transition-all duration-300`}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Length Slider */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Password Length: {length}</label>
        <input
          type="range"
          min="6"
          max="20"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-pink-500"
        />
      </div>

      {/* Options */}
      <div className="flex justify-between mb-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumAllowed((prev) => !prev)}
            className="accent-indigo-500"
          />
          Include Numbers
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
            className="accent-indigo-500"
          />
          Include Symbols
        </label>
      </div>

      {/* Generate Button */}
      <button
        onClick={passwordGenerator}
        className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg transition-all duration-300"
      >
        Generate Password
      </button>
    </div>
  </div>
);
}

export default App;