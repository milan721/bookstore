import { faPenNib, faPenToSquare, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { serverURL } from '../../services/serverURL'

const EditProfile = () => {
  const [offCanvasStatus,setOffCanvasStatus] = useState(false)
  const [userDetails,setUserDetails] = useState({
    username:'',
    password:'',
    cpassword:'',
    bio:'',
    profile:''
  })

  const [existingImage,setExistingImage] = useState('')
  const[preview,setPreview] = useState('')
  const[token,setToken]=useState('')


  const handleReset =()=>{
      const user =JSON.parse(sessionStorage.getItem('existingUser'))
      setUserDetails({username:user.username,password:user.password,cpassword:user.password, bio:user.bio})
      setExistingImage(user.profile)
      setPreview('')
    
  }

  const handleSubmit=async()=>{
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
        }else{
          toast.error('somethimg went wrong')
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
      const token = sessionStorage.getItem('token')
      setToken(token)
      const user =JSON.parse(sessionStorage.getItem('existingUser'))
      setUserDetails({username:user.username,password:user.password,cpassword:user.password, bio:user.bio})
      setExistingImage(user.profile)
    }
  },[])



  return (
    <>
      <div>
        <button onClick={()=>setOffCanvasStatus(true)} className="bg-blue-500 rounded text-white p-2 hover:bg-white hover:border hover:border-blue-500 hover:text-blue-500 "><FontAwesomeIcon icon={faPenToSquare}/> Edit</button>
      </div>

      {
        offCanvasStatus && <div>
          <div className='fixed inset-0 bg-gray-500/75 transition-opacity w-full h-full'></div>
          {/* when the side pop up canvas opens it will reduce the opacity of the other screen area so the focus goes to the canvas */}
          <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>
            <div className='bg-gray-800 px-3 py-4 flex justify-between text-white text-2xl'>
              <h1 >Edit User Profile</h1>
              <FontAwesomeIcon icon={faXmark} onClick={()=> setOffCanvasStatus(false)} className='mt-1.5 '/>
            </div>
            <div className='flex justify-center items-center flex-col'>

              <label htmlFor="imageFile">
                                    <input type="file" id="imageFile" style={{display:'none'}} onChange={(e)=>handleUploadImage(e)} />
                                    {existingImage == ''? <img src= style={{height:'150px',width:'150px',marginTop:'20px'}} />
                                    :
                                    existingImage.startsWith('') ?
                                    <img src={preview? preview:existingImage} alt="noimg" style={{width:'150px',height:'150px',marginTop:'20px', borderRadius:'50%'}} />
                                    :
                                    <img src={preview? preview:`${serverURL}/upload/${existingImage}`} alt="noimg" style={{width:'150px',height:'150px',marginTop:'20px', borderRadius:'50%'}} />
                                    }
                                    
                                    <div className='text-amber-400 p-4 rounded'style={{marginTop:'-50px',marginLeft:'110px'}}><FontAwesomeIcon icon={faPenNib}/></div>
                                </label>



               
                <div className='mb-3 ms-3 w-full px-5'><input value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} type="text" placeholder="Username" className="p-2 bg-white rounded border  border-gray-400  placeholder-gray-300 w-full" /></div>

                <div className='mb-3 ms-3 w-full px-5'><input type="text" placeholder="password" className="p-2 bg-white rounded border  border-gray-400  placeholder-gray-300 w-full" /></div>

                <div className='mb-3 ms-3 w-full px-5'><input type="text" placeholder="Confirm Password" className="p-2 bg-white rounded border  border-gray-400  placeholder-gray-300 w-full" /></div>

                <div className='mb-3 ms-3 w-full px-5'><textarea rows={5} type="text" placeholder="Bio" className="p-2 bg-white rounded border border-gray-400 placeholder-gray-300 w-full" /></div>


                <div className='flex'>
                  <div className="flex justify-end">
                  <button onClick={handleReset} className="bg-amber-500 rounded text-black p-3 hover:bg-white hover:border hover:border-amber-500 hover:text-amber-500">Reset</button>
                  <button onClick={handleSubmit} className="bg-green-500 rounded text-white p-3 hover:bg-white hover:border hover:border-green-500 hover:text-green-500 ms-4">Submit</button>
                </div>
                </div>
               
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default EditProfile