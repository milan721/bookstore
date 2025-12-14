import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPowerOff } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'

const AdminHeader = () => {
  const navigate = useNavigate()
  const logout=()=>{
    sessionStorage.removeItem('existingUser')
    sessionStorage.removeItem('token')
    navigate('/')
  }
  return (
    <>
    <div className='flex justify-between px-20 p-3'>
        <div className='flex items-center'>
            <img src="https://i.pinimg.com/736x/12/f3/f4/12f3f4ecc8d00b48041062625fa9ebed.jpg" alt="book store" style={{width:'80px',height:'80px'}} />
            <h1 className='ms-3 font-medium text-5xl'>BOOK STORE</h1>

        </div>
        <button onClick={logout} className='px-4 py-2 border border-black rounded hover:bg-black hover:text-white'>
            <FontAwesomeIcon icon={faPowerOff} /> Logout
        </button>
    </div>

    <marquee behavior="" direction="left" className="p-3 bg-gray-800 text-white">
        <p>Welcome,Admin... You're all set to manage and monitor the syste. Let's get to work</p>
    </marquee>
    </>
  )
}

export default AdminHeader