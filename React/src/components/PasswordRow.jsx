export default function PasswordRow({ 
  item, 
  showPassword, 
  handleEdit, 
  handleDelete, 
  writeClipboardText 
}) {
  return (
    <div key={item._id}>
      <div className="md:hidden bg-green-200 rounded-lg p-4 space-y-2 mb-3">
        <div className="flex justify-between">
          <span className="font-semibold text-green-800">Website:&nbsp;</span>
          <span className="text-gray-700 text-sm">{item.url}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-green-800">Username:&nbsp;</span>
          <span className="text-gray-600 text-sm">{item.username}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-green-800">Password:&nbsp;</span>
          <span className="text-gray-600 text-sm">{item.password}</span>
        </div>
        <div className="flex justify-center gap-3 mt-3">
          <button
            onClick={() => handleEdit(item)}
            className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-all cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="#ffffff">
              <path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/>
            </svg>
            Edit
          </button>
          <button 
            onClick={() => handleDelete(item._id)}
            className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition-all cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="#ffffff">
              <path d="m376-300 104-104 104 104 56-56-104-104 104-104-56-56-104 104-104-104-56 56 104 104-104 104 56 56Zm-96 180q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520Zm-400 0v520-520Z"/>
            </svg>
            Delete
          </button>
        </div>
      </div>
      
      <div className="hidden md:flex gap-4 py-3 px-4 bg-green-200 hover:bg-green-300 transition-all items-center">
        <div className="flex-1 min-w-0 text-gray-700 truncate flex justify-start items-center">
          <p className="w-full overflow-x-hidden overflow-ellipsis text-left">{item.url || "_"}</p>
          {item.url !== "" && (
            <CopyIcon onClick={() => writeClipboardText(item.url)} />
          )}
        </div>
        
        <TableColumn value={item.username} onCopy={() => writeClipboardText(item.username)} />
        
        <PasswordColumn 
          value={item.password} 
          isVisible={showPassword.password} 
          onCopy={() => writeClipboardText(item.password)} 
        />
        
        <ActionColumn onEdit={() => handleEdit(item)} onDelete={() => handleDelete(item._id)} />
      </div>
    </div>
  )
}

function TableColumn({ value, onCopy }) {
  return (
    <div className="flex-1 min-w-0 text-gray-700 truncate flex justify-between items-center">
      <p className="w-[88%] overflow-x-hidden overflow-ellipsis text-center">{value || "_"}</p>
      {value !== "" && (
        <CopyIcon onClick={onCopy} />
      )}
    </div>
  )
}

function PasswordColumn({ value, isVisible, onCopy }) {
  const displayValue = value || ""; 
  const maskedPassword = '•'.repeat(displayValue.length);
  
  return (
    <div className="flex-1 min-w-0 text-gray-600 truncate flex justify-between items-center gap-2">
      <p className="w-[88%] overflow-x-hidden overflow-ellipsis text-center">
        {!isVisible ? maskedPassword : displayValue || "_"}
      </p>
      {displayValue && <CopyIcon onClick={onCopy} />}
    </div>
  )
}

function ActionColumn({ onEdit, onDelete }) {
  return (
    <div className="flex-1 min-w-0 flex justify-center gap-4">
      <EditIcon onClick={onEdit} />
      <DeleteIcon onClick={onDelete} />
    </div>
  )
}

function CopyIcon({ onClick }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="16" 
      height="16" 
      fill="currentColor" 
      className="text-gray-500 hover:text-gray-900 hover:scale-105 ml-2" 
      onClick={onClick}
      viewBox="0 0 16 16"
    >
      <path d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z"/>
    </svg>
  )
}

function EditIcon({ onClick }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      height="22px" 
      viewBox="0 -960 960 960" 
      width="22px" 
      fill="#2563eb"
      className="cursor-pointer hover:fill-blue-700 hover:scale-110 transition-all duration-200"
      onClick={onClick}
    >
      <path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/>
    </svg>
  )
}

function DeleteIcon({ onClick }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      height="21px" 
      viewBox="0 -960 960 960" 
      width="21px" 
      fill="#dc2626"
      className="cursor-pointer hover:fill-red-700 hover:scale-110 transition-all duration-200"
      onClick={onClick}
    >
      <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
    </svg>
  )
}