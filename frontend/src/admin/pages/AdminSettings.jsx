import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenNib } from '@fortawesome/free-solid-svg-icons'
import { toast, ToastContainer } from 'react-toastify'
import { updateProfileApi } from '../../services/allApi'
import { adminProfileUpdateStatusContext } from '../../context/Contextshare'


const AdminSettings = () => {

  const [token,setToken] = useState('')
  const[existingProfileImage,setExistingProfileImage] = useState('')
  const[updateStatus,setUpdateStatus]=useState({})
  const{setAdminProfileUpdateStatus} = useContext(adminProfileUpdateStatusContext)

  const[adminDetails, setAdminDetails] = useState({
    username:'',
    password:'',
    cPassword:'',
    profile:''
  })

  const[preview,setPreview] = useState('')

  console.log(adminDetails);

  const handleAddFile = (e)=>{
    // console.log(e.target.files[0]);
    setAdminDetails({...adminDetails,profile:e.target.files[0]})

    if(e.target.files[0]!= ''){
      const url = URL.createObjectURL(  e.target.files[0])
      setPreview(url)
    }
    
  }
  console.log(preview);

  const handleReset =()=>{
    if(sessionStorage.getItem('token')){
        // const token = sessionStorage.getItem('token');
        // setToken(token)
        const user =JSON.parse(sessionStorage.getItem('existingUser'))
        setAdminDetails({username:user.username , password:user.password, cPassword:user.password})
        setExistingProfileImage(user.profile)
        
    }
    setPreview('')
  }


  const handleAdd=async()=>{
    const {username,password,cPassword,profile} = adminDetails
    console.log(username,password,cPassword,profile);

    if(!username || !password || !cPassword || !profile){
      toast.info('please enter the whole data')
    }else{

      if(password != cPassword){
        toast.warning('password must match')
      }else{
        if(preview){

          const reqBody = new FormData()

      for(let key in adminDetails){
        reqBody.append(key,adminDetails[key])
      }

      const reqHeader = {
        Authorization: `Bearer ${token}` ,
      }
      const result = await updateProfileApi(reqBody,reqHeader)
      console.log(result);
      if(result.status == 200){
        toast.success('profile updated successfully')
        sessionStorage.setItem('existingUser',JSON.stringify(result.data))
        setUpdateStatus(result.data)
        setAdminProfileUpdateStatus(result.data)
      }else{
        toast.error('something went wrong')
        setUpdateStatus(result)
      }

        }
        else{
          const reqHeader = {
        Authorization: `Bearer ${token}` ,
      }
      const result = await updateProfileApi({username,password,profile:existingProfileImage},reqHeader)
      console.log(result);
        }
      } 
    }
    
  }

   useEffect(()=>{
      if(sessionStorage.getItem('token')){
        const token = sessionStorage.getItem('token');
        setToken(token)
        const user =JSON.parse(sessionStorage.getItem('existingUser'))
        setAdminDetails({username:user.username , password:user.password, cPassword:user.password})
        setExistingProfileImage(user.profile)
        
    }
  },[updateStatus]);
  
  
  

  return (
    <>
    <AdminHeader/>
    <div className="grid grid-cols-[1fr_4fr]">
      <div className="bg-blue-100 flex flex-col items-center">
        <AdminSideBar/>

      </div>
      <div className='grid grid-cols-2 p-5 gap-10'>
        <div className='flex items-center justify-center'>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi, odio sequi sed commodi a nisi enim voluptate eveniet fugiat cumque placeat voluptates deleniti corrupti suscipit. Sequi id reprehenderit itaque nihil.
        </div>

        <div>
           
            
            <div className='flex justify-center items-center flex-col p-5 bg-blue-200 rounded'>

              <label htmlFor="AdminProfilefile">
                                    <input  type="file" id="AdminProfilefile"
                                     style={{display:'none'}} onChange={(e)=>handleAddFile(e)} />
                                    <img src="https://www.iconpacks.net/icons/2/free-user-icon-3297-thumb.png" style={{height:'150px',width:'150px',marginTop:'20px'}} />
                                    <div className='text-amber-400 p-4 rounded'style={{marginTop:'-50px',marginLeft:'110px'}}><FontAwesomeIcon icon={faPenNib}/></div>
                                </label>



               
                <div className='mb-3 ms-3 w-full px-5'><input type="text" placeholder="Username" value={adminDetails.username} onChange={(e)=>setAdminDetails({...adminDetails,username:e.target.value})} className="p-2 bg-white rounded border  border-gray-400  placeholder-gray-300 w-full" /></div>

                <div className='mb-3 ms-3 w-full px-5'><input type="text" value={adminDetails.password} onChange={(e)=>setAdminDetails({...adminDetails,password:e.target.value})} placeholder="password" className="p-2 bg-white rounded border  border-gray-400  placeholder-gray-300 w-full" /></div>

                <div className='mb-3 ms-3 w-full px-5'><input type="text" placeholder="Confirm Password" value={adminDetails.cPassword} onChange={(e)=>setAdminDetails({...adminDetails,cPassword:e.target.value})} className="p-2 bg-white rounded border  border-gray-400  placeholder-gray-300 w-full" /></div>

                


                <div className='flex'>
                  <div className="flex justify-end">
                  <button type='button' onClick={handleReset} className="bg-amber-500 rounded text-black p-3 hover:bg-white hover:border hover:border-amber-500 hover:text-amber-500">Reset</button>
                  <button onClick={handleAdd} type='button' className="bg-green-500 rounded text-white p-3 hover:bg-white hover:border hover:border-green-500 hover:text-green-500 ms-4">Submit</button>
                </div>
                </div>
               
            </div>
          </div>
        </div>
      </div>

      <ToastContainer
                      theme="colored"
                      position="top-center"
                      autoClose={2000}
                    />

    
    <Footer/>
    </>
  )
}

export default AdminSettings