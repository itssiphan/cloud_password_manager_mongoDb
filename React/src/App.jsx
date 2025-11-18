import { useState, useEffect } from "react"
import { ToastContainer, toast } from 'react-toastify';
import Navbar, { Logo } from "@/components/Navbar"
import Footer from "@/components/Footer"
import PasswordForm from "@/components/PasswordForm"
import PasswordTable from "@/components/PasswordTable"
import "./App.css"

export default function App() {
  const [input, setInput] = useState({ url: "", username: "", password: "" });
  const [showPassword, setShowPassword] = useState({ input: true, password: false });
  const [savedPassword, setSavedPassword] = useState([]);
  const [btnText, setBtnText] = useState("Save Password");
  const [editingId, setEditingId] = useState(null);

  const apiCall = (url, options = {}) => {
    return fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options
    })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return res.json();
    });
  };

  const loadData = () => apiCall("http://localhost:3000");
  const insertPassword = (data) => apiCall("http://localhost:3000/insert_password", { 
    method: "POST", body: JSON.stringify(data) 
  });
  const updatePassword = (id, data) => apiCall("http://localhost:3000/update_password", { 
    method: "PUT", body: JSON.stringify({ id, ...data }) 
  });
  const deletePassword = (id) => apiCall("http://localhost:3000/delete_password", { 
    method: "DELETE", body: JSON.stringify({ id }) 
  });
  const clearDatabase = () => apiCall("http://localhost:3000/clear_database", { 
    method: "DELETE" 
  });

  useEffect(() => {
    loadData().then(data => setSavedPassword(data || [])).catch(() => setSavedPassword([]));
  }, []);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const { url, username, password } = input;
    if (!url.trim() || !username.trim() || !password.trim()) {
      toast.error('Please fill all fields!'); return;
    }

    const data = { url: url.trim(), username: username.trim(), password: password.trim() };
    const action = editingId ? updatePassword(editingId, data) : insertPassword(data);

    action
      .then(result => {
        if (result.success) {
          setSavedPassword(prev => 
            editingId 
              ? prev.map(item => item._id === editingId ? result.data : item)
              : [...prev, result.data]
          );
          toast.success(editingId ? 'Password updated!' : 'Password saved!');
          resetForm();
        }
      })
      .catch(error => {
        console.error("Error:", error);
        toast.error(`Failed to ${editingId ? 'update' : 'save'} password!`);
      });
  };

  const resetForm = () => {
    setInput({ url: "", username: "", password: "" });
    setBtnText("Save Password");
    setEditingId(null);
  };

  const handleEdit = (item) => {
    setInput({ url: item.url, username: item.username, password: item.password });
    setBtnText("Update Password");
    setEditingId(item._id);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this password?")) {
      deletePassword(id)
        .then(() => {
          setSavedPassword(prev => prev.filter(p => p._id !== id));
          toast.success('Password deleted!');
        })
        .catch(error => {
          console.error("Delete error:", error);
          toast.error('Failed to delete!');
        });
    }
  };

  const handleDeleteAll = () => {
    if (savedPassword.length === 0) {
      toast.info('No passwords to delete!'); return;
    }
    if (confirm("Delete ALL passwords?")) {
      clearDatabase()
        .then(() => {
          setSavedPassword([]);
          toast.success('All passwords deleted!');
        })
        .catch(error => {
          console.error("Clear error:", error);
          toast.error('Failed to delete all!');
        });
    }
  };

  const writeClipboardText = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => toast.success('Copied!'))
      .catch(error => console.error('Copy failed:', error));
  };

  return (
    <>
      <header>
        <Navbar/>
      </header>

      <ToastContainer position="top-right" autoClose={2000} theme="light" />
      
      <main className="flex flex-1 items-center gap-6 flex-col bg-green-100 min-h-screen py-6 px-4">
        <div className="first mt-5 text-center w-full max-w-4xl">
          <Logo passColor="text-black" fontSize="text-3xl md:text-3xl"/>
          <p className="text-green-900 text-base md:text-lg mt-2">Your own Password Manager</p>
        </div>

        <PasswordForm 
          input={input} handleInput={handleInput} handleSave={handleSave}
          showPassword={showPassword} setShowPassword={setShowPassword} btnText={btnText}
        />

        <PasswordTable 
          savedPassword={savedPassword} showPassword={showPassword} setShowPassword={setShowPassword}
          handleEdit={handleEdit} handleDelete={handleDelete} handleDeleteAll={handleDeleteAll}
          writeClipboardText={writeClipboardText}
        />
      </main>
      
      <footer>
        <Footer/>
      </footer>
    </>  
  )
}