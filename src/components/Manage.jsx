import React, { useEffect, useState } from 'react'
import { useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manage = () => {
  const ref = useRef()
  const passwordRef = useRef()
  const [form, setForm] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setPasswordArray] = useState([])

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setPasswordArray(JSON.parse(passwords))
    }

  }, [])

  const showPassword = () => {
    passwordRef.current.type = "text"
    if (ref.current.src.includes('eyeclose.png')) {
      ref.current.src = '/icons/eye.png';
      passwordRef.current.type = "password"

    } else {
      ref.current.src = '/icons/eyeclose.png';
    }
  }
  const savepassword = () => {
  if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
      setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
      localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
      setForm({ site: "", username: "", password: "" })
      toast('Password was saved', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } else {
      toast("Error: the password was not saved")
    }

  }

  const deletepassword = (id) => {
    let c = confirm("Do you want to delete this password?")
    if (c) {
      setPasswordArray(passwordArray.filter(item => item.id !== id))
      localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
    }
  }

  const editpassword = (id) => {
    setForm(passwordArray.filter(i => i.id === id)[0])
    setPasswordArray(passwordArray.filter(item => item.id !== id))
  }
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const copyText = (item) => {
    toast('Copied to clipbord', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

    navigator.clipboard.writeText(item)
  }
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div className="flex items-center justify-center min-h-[91vh] bg-gray-100 flex-col px-4">
        {/* Card Form */}
        <div className="bg-white shadow-lg rounded-2xl p-5 w-full max-w-md text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Pass<span className="text-blue-600">OP</span>
          </h1>
          <p className="text-gray-500 mb-6 text-sm md:text-base">
            Your own password manager
          </p>

          <div className="space-y-4">
            {/* Website / Service input */}
            <input
              value={form.site}
              onChange={handleChange}
              type="text"
              name="site"
              required
              placeholder="Enter website / service"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
            />

            {/* Username / Password container */}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                value={form.username}
                onChange={handleChange}
                type="text"
                name="username"
                required
                placeholder="Username / Email"
                className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
              />
              <div className="relative flex-1">
                <input
                  ref={passwordRef}
                  value={form.password}
                  onChange={handleChange}
                  type="password"
                  name="password"
                  placeholder="Password"
                  required
                  className="w-full border rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
                />
                <span
                  className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
                  onClick={showPassword}
                >
                  <img ref={ref} src="/icons/eye.png" alt="toggle password" className="w-5 h-5" />
                </span>
              </div>
            </div>

            {/* Add button */}
            <button
              onClick={savepassword}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 shadow-md transition text-sm md:text-base"
            >
              <img src="/icons/add.png" alt="add" className="w-5 h-5" />
              Add Password
            </button>
          </div>
        </div>

        {/* Passwords Table */}
        <div className="passwords flex justify-center items-center mt-6 bg-gray-100 flex-col w-full px-2">
          <h2 className="font-bold text-2xl md:text-3xl mb-2 text-blue-800">
            Your Passwords
          </h2>
          <div className="overflow-x-auto shadow-lg rounded-2xl w-full max-w-4xl">
            {passwordArray.length === 0 && (
              <div className="text-black p-4 text-center">No password to show</div>
            )}

            {passwordArray.length !== 0 && (
              <table className="table-auto w-full border-collapse bg-white text-left text-xs sm:text-sm md:text-base text-gray-600">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 font-semibold">Website / Service</th>
                    <th className="px-4 sm:px-6 py-3 font-semibold">Username / Email</th>
                    <th className="px-4 sm:px-6 py-3 font-semibold">Password</th>
                    <th className="px-4 sm:px-6 py-3 font-semibold">Activity</th>
                  </tr>
                </thead>
                <tbody>
                  {passwordArray.map((item, idx) => (
                    <tr
                      key={idx}
                      className="odd:bg-gray-50 even:bg-white hover:bg-blue-50 transition"
                    >
                      <td className="px-4 sm:px-6 py-3">
                        <div className="flex items-center justify-between gap-2">
                          <a
                            href={item.site}
                            target="_blank"
                            className="text-blue-600 hover:underline truncate max-w-[120px] sm:max-w-[150px]"
                          >
                            {item.site}
                          </a>
                          <button
                            className="p-1 hover:bg-gray-100 rounded transition"
                            onClick={() => {
                              copyText(item.site);
                            }}
                          >
                            <img src="icons/copy.png" alt="copy site" className="w-4 sm:w-5 h-4 sm:h-5" />
                          </button>
                        </div>
                      </td>

                      <td className="px-4 sm:px-6 py-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate max-w-[120px] sm:max-w-[150px]">{item.username}</span>
                          <button
                            className="p-1 hover:bg-gray-100 rounded transition"
                            onClick={() => {
                              copyText(item.username);
                            }}
                          >
                            <img src="icons/copy.png" alt="copy username" className="w-4 sm:w-5 h-4 sm:h-5" />
                          </button>
                        </div>
                      </td>

                      <td className="px-4 sm:px-6 py-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate max-w-[120px] sm:max-w-[150px]">{item.password}</span>
                          <button
                            className="p-1 hover:bg-gray-100 rounded transition"
                            onClick={() => {
                              copyText(item.password);
                            }}
                          >
                            <img src="icons/copy.png" alt="copy password" className="w-4 sm:w-5 h-4 sm:h-5" />
                          </button>
                        </div>
                      </td>

                      <td className="px-4 sm:px-6 py-3">
                        <div className="flex items-center gap-3">
                          <button onClick={() => editpassword(item.id)}>
                            <img src="icons/edit.png" alt="edit" className="w-5 h-5" />
                          </button>
                          <button onClick={() => deletepassword(item.id)}>
                            <img src="icons/delete.png" alt="delete" className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

    </>
  )
}

export default Manage
