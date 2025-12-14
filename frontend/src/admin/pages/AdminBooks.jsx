import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { allBookAdminApi, approveBookApi, getAllUsersApi } from '../../services/allApi'

const AdminBooks = () => {
  const [bookStatus, setBookStatus] = useState(true);
    const [userStatus, setUserStatus] = useState(false);
    const [bookDetails, setBookDetails] = useState([]);
    const [token,setToken] = useState('')
    const [approveStatus, setApproveStatus] = useState(false);
    const [allUsers, setAllUsers] = useState([]);






    const getAllBookAdmin = async(token)=>{
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const result = await allBookAdminApi(reqHeader);
      console.log(result.data);
      if(result.status == 200){
        setBookDetails(result.data);
      }
      
    };

    console.log(bookDetails);


    const approveBook = async(data)=>{
      console.log(data);
      const reqHeader = {
        Authorization: `Bearer ${token}` ,
      }
        console.log(reqHeader);
        const result = await approveBookApi(data,reqHeader)
        console.log(result);
        if(result.status == 200){
          setApproveStatus(true)
        }

}
    

// get all users
const getAllUsers = async()=>{
const reqHeader = {
Authorization: `Bearer ${token}` ,
};

const result = await getAllUsersApi(reqHeader)
console.log(result.data);
setAllUsers(result.data)
}



  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      const token = sessionStorage.getItem('token');
      setToken(token)
      getAllBookAdmin(token)
    }
    if(userStatus == true){
      getAllUsers(token)
    }
  },[approveStatus,userStatus,bookStatus]);


  return (
    <>
    <AdminHeader/>
    <div className="grid grid-cols-[1fr_4fr]">
      <div className="bg-blue-100 flex flex-col items-center">
        <AdminSideBar/>

      </div>
      <div>
        <div className="flex justify-center items-center my-5">
          <p onClick={()=>{setBookStatus(true);setUserStatus(false)}}
            className={
              bookStatus
                ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
                : userStatus
                ? "p-4 text-black border-b border-gray-200"
                : "p-4 text-black border-b border-gray-200"
            }
          >
            Book List
          </p>

          
          <p onClick={()=>{setBookStatus(false);setUserStatus(true);}}
            className={
              bookStatus
                ? "p-4 text-black border-b border-gray-200"
                : userStatus
                ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
                : "p-4 text-black border-b border-gray-200"
            }
          >
            Users
          </p>
      </div>


      {/* content */}
{bookStatus && (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                  gap-4 w-full justify-items-center mt-20 mb-10 md:mt-0">

    {bookDetails && bookDetails.length > 0 ? (
      bookDetails.map((item, index) => (
        <div 
          key={index}
          className={item?.status=="sold" ? "p-3 shadow-md opacity-55 mt-10 me-2 w-full max-w-[225px] h-[420px]": "p-3 shadow-md  mt-10 me-2 w-full max-w-[225px] h-[420px]"}
        >
          <img 
            src={item?.imageurl}
            alt="book img" 
            className="w-full h-[280px] object-cover" 
          />

          <div className="flex justify-center flex-col items-center mt-3">
            <p className="text-blue-700 text-sm">{item?.author}</p>
            <p className="text-base">{item?.title}</p>
            <p className="text-base">${item?.dprice}</p>

            {item?.status == 'pending' && <button onClick={()=>approveBook(item)} className="w-full py-2 bg-green-900 text-white 
                               hover:border hover:border-green-900 
                               hover:text-green-900 hover:bg-white 
                               mt-1 transition">
                                Approve
            </button>}

            {item ?. status == "approved" &&
<div className="flex justify-end w-full">
<img
src="https://static.vecteezy.com/system/resources/thumbnails/
019/465/852/small_2x/
tick-mark-icon-symbol-on-transparent-background-free-png.png"
alt="approved"
style={{ width: "40px", height: "40px" }}/>

</div>}

          </div>
        </div>
      ))
    ) : (
      <p>No book added</p>
    )}

  </div>
)}




 {userStatus &&        ( <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full justify-items-center mt-10 mb-10 md:mt-0'>

    {allUsers?.length>0?
    allUsers?.map((user)=>(<div className='p-3 shadow me-2 w-full mt-10 max-w-[225px] h-[325px]'>
    <h2>ID: {user?._id}</h2>
    <img src={user?.profile? user?.profile ==''? "https://www.shutterstock.com/image-vector/user-profile-icon-vector-avatar-600nw-2558760599.jpg" : `${user?.profile}` : "https://www.shutterstock.com/image-vector/user-profile-icon-vector-avatar-600nw-2558760599.jpg"} alt="book img" className='w-full h-[200px] object-cover' />
    <div className='flex justify-center flex-col items-center mt-3'>
      <p className='text-blue-700 text-base'>{user?.username}</p>
      <p className='text-base'>{user?.email}</p>
      
    </div>
  </div>))
    :
  <p>No users registered yet!!!</p>
  }


</div>)}

    </div>
    
    </div>
    <Footer/>
    </>
  )
}

export default AdminBooks