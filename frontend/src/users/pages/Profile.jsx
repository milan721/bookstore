import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faSquarePlus } from "@fortawesome/free-solid-svg-icons";
import EditProfile from "../components/EditProfile";
import { ToastContainer, toast } from "react-toastify";
import { uploadBookApi } from "../../services/allApi";


const Profile = () => {
  const [sellStatus, setSellStatus] = useState(true);
  const [bookStatus, setBookStatus] = useState(false);
  const [purchaseStatus, setPurchaseStatus] = useState(false);

  const [bookDetails,setBookDetails] = useState({
    title:'',author:'',noofpages:'',imageurl:'',price:'',dprice:'',abstract:'',publisher:'',language:'',isbn:'',category:'',uploadImages:[],
  })

  console.log(bookDetails);
  
  const [preview,setPreview] = useState("")
  const [previewList,setPreviewList] = useState([])
  const [token,setToken] = useState("")
  const[username,SetUserName]= useState('')



  const handleUpLoadImg=(e)=>{
    const fileArray = bookDetails.uploadImages
    // console.log(e.target.files[0])
    fileArray.push(e.target.files[0])
    setBookDetails({...bookDetails,uploadImages:fileArray})

    const url=URL.createObjectURL(e.target.files[0])
    console.log(url);
    setPreview(url)

    const newArray = previewList
    newArray.push(url)
    setPreviewList(newArray)

    
  }


  const handleReset=()=>{
    setBookDetails({
      title:'',author:'',noofpages:'',imageurl:'',price:'',dprice:'',abstract:'',publisher:'',language:'',isbn:'',category:'',uploadImages:[]
    })
    setPreview('')
    setPreviewList([])
  }


  const handleSubmit=async()=>{
    const{title,author,noofpages,imageurl,price,dprice,abstract,publisher,language,isbn,category,uploadImages} = bookDetails

    if( !title || !author || !noofpages || !imageurl || !price|| !dprice || !abstract || !publisher || !language || !isbn || !category || uploadImages.length==0){
      toast.info('please fill form completely!')
    }else{
      const reqHeader ={
      "Authorization" : `Bearer ${token}` 
    }
    const reqBody = new FormData()

    for(let key in bookDetails){
      if(key!="uploadImages"){
        reqBody.append(key,bookDetails[key])
      }else{
        bookDetails.uploadImages.forEach((item)=>{
          reqBody.append("uploadImages",item)
        })
      }
    }
    const result = await uploadBookApi(reqBody,reqHeader)
    console.log(result);

    if(result.status == 401){
      toast.warning(result.response.data)
      handleReset()

    }else if (result.status == 200){
      toast.success('book added successfully')
      handleReset()

    }else{
      toast.error('somethimg went wrong')
      handleReset()
    }
    

  }
}

  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      const token = sessionStorage.getItem('token')
      setToken(token)
    }
  },[])

  return (
    <>
      <Header />
      <div style={{ height: "200px" }} className="bg-gray-500"></div>

      <div
        style={{
          height: "230px",
          width: "230px",
          borderRadius: "50%",
          marginLeft: "70px",
          marginTop: "-130px",
        }}
        className="bg-white p-3"
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
          alt="profile pic"
        />
      </div>
      <div className="flex px-20 mt-5">
        <p className="flex justify-center items-center">
          <span className="text-3xl">Viraj Raichel</span>{" "}
          <FontAwesomeIcon
            icon={faCircleCheck}
            className="text-blue-500 ms-3"
          />
        </p>
        <EditProfile />
      </div>
      <p className="md:px-20 px-5 my-5 text-justify">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure laborum,
        tenetur pariatur hic quibusdam nisi saepe sapiente numquam. Voluptates
        doloremque molestiae quo voluptatibus placeat quae totam magnam quia
        reiciendis quisquam.
      </p>

      {/* tab */}

      <div className="md:px-40">
        <div className="flex justify-center items-center my-5">
          <p onClick={()=>{setSellStatus(true);setBookStatus(false);setPurchaseStatus(false)}}
            className={
              sellStatus
                ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
                : bookStatus
                ? "p-4 text-black border-b border-gray-200"
                : "p-4 text-black border-b border-gray-200"
            }
          >
            Sell Book
          </p>

          <p onClick={()=>{setSellStatus(false);setBookStatus(true);setPurchaseStatus(false)}}
            className={
              sellStatus
                ? "p-4 text-black border-b border-gray-200"
                : bookStatus
                ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
                : "p-4 text-black border-b border-gray-200"
            }
          >
            Sold History
          </p>

          <p onClick={()=>{setSellStatus(false);setBookStatus(false);setPurchaseStatus(true)}}
            className={
              sellStatus
                ? "p-4 text-black border-b border-gray-200"
                : bookStatus
                ? "p-4 text-black border-b border-gray-200"
                : "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
            }
          >
            Purchase History
          </p>
        </div>



        {/* contents */}

            {sellStatus && <div className="bg-gray-200 p-10 mt-20 mb-20">
                <h1 className="text-center text-3xl font-medium">Book Details</h1>
                <div className="md:grid grid-cols-2 mt-5 w-full ">
                    <div className="">
                        <div className="mb-3">
                            <input value={bookDetails.title} onChange={(e)=>setBookDetails({...bookDetails,title:e.target.value})} type="text" placeholder="title" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    

                    <div>
                        <div className="mb-3">
                            <input value={bookDetails.author} onChange={(e)=>setBookDetails({...bookDetails,author:e.target.value})} type="text" placeholder="Author" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>

                    <div>
                        <div className="mb-3">
                            <input value={bookDetails.noofpages} onChange={(e)=>setBookDetails({...bookDetails,noofpages:e.target.value})} type="text" placeholder="No.of Pages" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>

                    <div>
                        <div className="mb-3">
                            <input value={bookDetails.imageurl} onChange={(e)=>setBookDetails({...bookDetails,imageurl:e.target.value})} type="text" placeholder="Image URL" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>

                    <div>
                        <div className="mb-3">
                            <input value={bookDetails.price} onChange={(e)=>setBookDetails({...bookDetails,price:e.target.value})} type="text" placeholder="Price" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>

                    <div>
                        <div className="mb-3">
                            <input value={bookDetails.dprice} onChange={(e)=>setBookDetails({...bookDetails,dprice:e.target.value})} type="text" placeholder="Discount Price" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>

                    <div>
                        <div className="mb-3">
                            <textarea value={bookDetails.abstract} onChange={(e)=>setBookDetails({...bookDetails,abstract:e.target.value})} rows={5} type="text" placeholder="Abstract" className="p-2  bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>
                    </div>

                   <div className="md:mx-5">
                        <div>
                            <div className="mb-3">
                                <input value={bookDetails.publisher} onChange={(e)=>setBookDetails({...bookDetails,publisher:e.target.value})} type="text" placeholder="Publisher" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                            </div>
                        </div>
    
                        <div>
                            <div className="mb-3">
                                <input value={bookDetails.language} onChange={(e)=>setBookDetails({...bookDetails,language:e.target.value})} type="text" placeholder="Language" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                            </div>
                        </div>
    
                        <div>
                            <div className="mb-3">
                                <input value={bookDetails.isbn} onChange={(e)=>setBookDetails({...bookDetails,isbn:e.target.value})} type="text" placeholder="ISBN" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                            </div>
                        </div>
    
                        <div>
                            <div className="mb-3">
                                <input value={bookDetails.category} onChange={(e)=>setBookDetails({...bookDetails,category:e.target.value})} type="text" placeholder="Category" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                            </div>

                            <div className="mb-3 flex justify-center items-center w-full mt-10">
                                {!preview? <label htmlFor="imageFile">
                                    <input type="file" id="imageFile" style={{display:'none'}} onChange={e=>handleUpLoadImg(e)} />
                                    <img src="https://png.pngtree.com/png-vector/20221016/ourmid/pngtree-upload-file-vector-single-icon-clipart-transparent-background-png-image_6318311.png" alt="img upload" style={{height:'200px',width:'200px'}} />
                                </label>:
                                <img src={preview} style={{height:'200px',width:'200px'}} />
                                }
                            </div>

                            {preview && <div className="mb-3 flex justify-center items-center">
                               { previewList?.map((item)=>( <img src={item} alt="noimg" style={{height:'80px',width:'80px'}} className="me-1"/>))}

                                <label htmlFor="imageFile">
                                    <input type="file" id="imageFile" style={{display:'none'}} onChange={e=>handleUpLoadImg(e)} />
                                     <FontAwesomeIcon icon={faSquarePlus} className="fa-2x shadow ms-3"/>
                                </label>

                               
                            </div>}

                        </div>
                   </div>

                </div>

                <div className="flex justify-end">
                  <button onClick={handleReset} className="bg-amber-500 rounded text-black p-3 hover:bg-white hover:border hover:border-amber-500 hover:text-amber-500">Reset</button>
                  <button onClick={handleSubmit} className="bg-green-500 rounded text-white p-3 hover:bg-white hover:border hover:border-green-500 hover:text-green-500 ms-4">Submit</button>
                </div>
                

                </div>}









            {bookStatus && 
            <div className="p-10 my-20 shadow rounded">
              <div className="bg-gray-200 p-4 rounded">
                <div className="md:grid grid-cols-[3fr_1fr]">
                 <div> 
                  <h1>Book Name</h1>
                  <h1>Author</h1>
                  <h3 className="text-blue-600">$ Price</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus ab doloribus nobis, quibusdam voluptatem sit quas! Temporibus reprehenderit, blanditiis fugit odit nam deleniti sint inventore animi illum voluptatum nemo earum!</p>
                  <div className="flex mt-5 gap-4">
                    <img src="https://png.pngtree.com/png-vector/20230830/ourmid/pngtree-pending-imminent-rubber-stamp-image_9932560.png" alt="" style={{width:"80px",height:"70px"}} />
                    <img src="https://static.vecteezy.com/system/resources/previews/021/433/029/non_2x/sold-rubber-stamp-free-png.png" alt="" style={{width:"80px",height:"70px"}} />
                    <img src="https://pngimg.com/d/approved_PNG54.png" alt="" style={{width:"70px",height:"70px"}} />
                    
                  </div>
                 </div>
                 <div>
                  <img src="https://i.pinimg.com/736x/8c/5e/2e/8c5e2e101290733861ad05c4d6e3c868.jpg" alt="img" className="w-full" style={{height:"350px"}} />
                  <div className="flex justify-end mt-4">
                    <button className="bg-red-500 rounded text-white p-2 hover:bg-white hover:border hover:border-red-500 hover:text-red-500 ">Delete</button>
                  </div>
                 </div>
                </div>
              </div>

                <div className="flex justify-center items-center flex-col">
                  <img src="https://i.pinimg.com/originals/00/ec/d9/00ecd9ee4a5c53ff2c65c189df7e48ec.gif" alt="" style={{height:'200px',width:'200px'}}/>
                  <p className="text-red-600 text-2xl">No books added yet</p>
                </div>

              </div>}























            {purchaseStatus && <div className="p-10 my-20 shadow rounded">
              <div className="bg-gray-200 p-4 rounded">
                <div className="md:grid grid-cols-[3fr_1fr]">
                 <div> 
                  <h1>Book Name</h1>
                  <h1>Author</h1>
                  <h3 className="text-blue-600">$ Price</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus ab doloribus nobis, quibusdam voluptatem sit quas! Temporibus reprehenderit, blanditiis fugit odit nam deleniti sint inventore animi illum voluptatum nemo earum!</p>
                  <div className="flex mt-5 gap-4">
                    <img src="https://png.pngtree.com/png-vector/20230830/ourmid/pngtree-pending-imminent-rubber-stamp-image_9932560.png" alt="" style={{width:"80px",height:"70px"}} />
                    <img src="https://static.vecteezy.com/system/resources/previews/021/433/029/non_2x/sold-rubber-stamp-free-png.png" alt="" style={{width:"80px",height:"70px"}} />
                    <img src="https://pngimg.com/d/approved_PNG54.png" alt="" style={{width:"70px",height:"70px"}} />
                    
                  </div>
                 </div>
                 <div>
                  <img src="https://i.pinimg.com/736x/8c/5e/2e/8c5e2e101290733861ad05c4d6e3c868.jpg" alt="img" className="w-full" style={{height:"350px"}} />
                  <div className="flex justify-end mt-4">
                    <button className="bg-red-500 rounded text-white p-2 hover:bg-white hover:border hover:border-red-500 hover:text-red-500 ">Delete</button>
                  </div>
                 </div>
                </div>
              </div>

                <div className="flex justify-center items-center flex-col">
                  <img src="https://i.pinimg.com/originals/00/ec/d9/00ecd9ee4a5c53ff2c65c189df7e48ec.gif" alt="" style={{height:'200px',width:'200px'}}/>
                  <p className="text-red-600 text-2xl">No books added yet</p>
                </div>

              </div>}


      </div>


       <ToastContainer
                theme="colored"
                position="top-center"
                autoClose={2000}
              />
              {/* place this just above the footer */}

      <Footer />
    </>
  );
};

export default Profile;
