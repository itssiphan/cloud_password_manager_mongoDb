import PasswordHeader from "./PasswordHeader"
import PasswordRow from "./PasswordRow"

export default function PasswordTable({ 
  savedPassword, 
  showPassword, 
  setShowPassword, 
  handleEdit, 
  handleDelete, 
  handleDeleteAll, 
  writeClipboardText 
}) {
  return (
    <div className="w-full max-w-4xl mt-3 rounded-xl">
      <div className="flex justify-between items-center mb-4 px-5">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">Your Passwords</h1>
        <p className="text-[15px] font-semibold text-red-500 hover:text-red-700 cursor-pointer" onClick={handleDeleteAll}>Clear all</p>
      </div>
      
      <PasswordHeader showPassword={showPassword} setShowPassword={setShowPassword} />
      
      <div className="">
        {savedPassword.length === 0 ? (
          <div className="text-center py-6 text-gray-500 text-sm md:text-base">
            No passwords saved yet. Add your first password above!
          </div>
        ) : (
          savedPassword.map(item => (
            <PasswordRow 
              key={item._id}
              item={item}
              showPassword={showPassword}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              writeClipboardText={writeClipboardText}
            />
          ))
        )}
      </div>
    </div>
  )
}