export default function PasswordHeader({ showPassword, setShowPassword }) {
  return (
    <div className="hidden md:flex gap-4 py-3 px-4 bg-green-600 font-semibold text-white rounded-t-lg">
      <div className="flex-1 text-center min-w-0">Website</div>
      <div className="flex-1 text-center min-w-0">Username</div>
      <div 
        className="flex-1 text-center min-w-0 cursor-pointer flex items-center justify-center gap-3"
        onClick={() => setShowPassword({...showPassword, password: !showPassword.password})}>
        Password
        {showPassword.password ? (
          <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
          </svg>
        ) : (
          <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 16 16">
            <path d="M11 1a2 2 0 0 0-2 2v4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h5V3a3 3 0 0 1 6 0v4a.5.5 0 0 1-1 0V3a2 2 0 0 0-2-2z"/>
          </svg>
        )}
      </div>
      <div className="flex-1 text-center min-w-0 text-center">Actions</div>
    </div>
  )
}