import { useState } from "react"

export default function PasswordForm({ 
  input, 
  handleInput, 
  handleSave, 
  showPassword, 
  setShowPassword, 
  btnText 
}) {
  return (
    <div className="second w-full max-w-4xl space-y-4">
      <form onSubmit={(e) => {
        e.preventDefault();
        handleSave();
      }}>
        <input 
          type="text" 
          name="url"
          value={input.url}
          onChange={handleInput}
          autoComplete="url"
          className="w-full border-2 border-green-300 rounded-full px-4 md:px-5 py-2 md:py-2 focus:outline-none focus:border-green-500 transition-all text-sm md:text-base" 
          placeholder="Enter website URL" 
        />
        <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-6 mt-4">
          <input 
            type="text" 
            name="username"
            value={input.username}
            onChange={handleInput}
            autoComplete="username"
            className="w-full md:w-[75%] border-2 border-green-300 rounded-full px-4 md:px-5 py-2 md:py-2 focus:outline-none focus:border-green-500 transition-all text-sm md:text-base" 
            placeholder="Enter Username" 
          />
          <div className="flex justify-center items-center relative w-full md:w-[25%]">
            <input 
              type={showPassword.input ? "password" : "text"}
              name="password"
              value={input.password}
              onChange={handleInput}
              autoComplete="current-password"
              className="w-full border-2 border-green-300 rounded-full pl-4 pr-8 md:pl-5 md:pr-9 py-2 md:py-2 focus:outline-none focus:border-green-500 transition-all text-sm md:text-base" 
              placeholder="Enter Password" 
            />
            {showPassword.input ? (
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                fill="currentColor" 
                className="absolute right-4 cursor-pointer" 
                onClick={() => setShowPassword({...showPassword, input: false})}
                viewBox="0 0 16 16"
              >
                <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
                <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
              </svg>
            ) : (
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                fill="currentColor" 
                className="absolute right-4 cursor-pointer" 
                onClick={() => setShowPassword({...showPassword, input: true})}
                viewBox="0 0 16 16"
              >
                <path d="m10.79 12.912-1.614-1.615a3.5 3.5 0 0 1-4.474-4.474l-2.06-2.06C.938 6.278 0 8 0 8s3 5.5 8 5.5a7 7 0 0 0 2.79-.588M5.21 3.088A7 7 0 0 1 8 2.5c5 0 8 5.5 8 5.5s-.939 1.721-2.641 3.238l-2.062-2.062a3.5 3.5 0 0 0-4.474-4.474z"/>
                <path d="M5.525 7.646a2.5 2.5 0 0 0 2.829 2.829zm4.95.708-2.829-2.83a2.5 2.5 0 0 1 2.829 2.829zm3.171 6-12-12 .708-.708 12 12z"/>
              </svg>
            )}
          </div> 
        </div>
        <div className="flex justify-center items-center mt-4">
          <button 
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-6 md:px-9 py-2 md:py-3 font-semibold rounded-full cursor-pointer shadow-md text-sm md:text-base"
          >
            {btnText}
          </button>
        </div>
      </form>
    </div>
  )
}