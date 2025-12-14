import React, { useContext, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { homeBookApi } from '../../services/allApi'
import { searchKeyContext } from '../../context/Contextshare'
import { toast, ToastContainer } from 'react-toastify'

const Home = () => {

  const [homeBooks,setHomeBooks] = useState([])
   const {searchKey, setSearchKey} = useContext(searchKeyContext)
   const navigate = useNavigate()

  const getAllBooks = async()=>{
    const result = await homeBookApi()
    console.log(result);
    if (result.status==200) {
      setHomeBooks(result.data)
    }
    
  }

  console.log(homeBooks);

  const handleSearch =()=>{
console.log("inside search");
const token = sessionStorage.getItem("token")

if(searchKey == ""){
  toast.info("Please Enter the title of any book !!! ")
}else if(!token){
  toast.info("Please login!!! ")
  setTimeout(()=>{navigate("/login")},2500)
} else if( searchKey && token ) {
  navigate('/all-books')
}else{
  toast.error('something went wrong.!!!')
}
  }
  

  useEffect(()=>{
    setSearchKey('')
    getAllBooks()
  },[])

  return (
    <>
    <Header/>
    <header className='flex justify-center items-center'>
      <div id='main' className='flex justify-center items-center w-full'>
        <div className='md:grid grid-cols-3'>
          <div></div>
          <div className='text-white flex justify-center items-center flex-col'>
            <h3 className='text-5xl'>Wonderful Gifts</h3>
            <p>Give your family and friends a book</p>
            <div className='flex mt-30 w-full'>
              <input onChange={e=>setSearchKey(e.target.value)} type="text" placeholder='Search Books'  className='py-2 px-4 bg-white rounded-3xl placeholder-gray-400 w-full text-black' />
              <FontAwesomeIcon icon={faMagnifyingGlass} className='text-blue-700' style={{marginTop:'11px',marginLeft:'-30px'}} onClick={handleSearch}/>
            </div>
          </div>
          <div></div>
        </div>
      </div>
    </header>




    {/* new arrival */}
    <section className='flex justify-center items-center flex-col md:p-10 md:px-40 p-5'>
      <h2 className='text-2xl'>NEW ARRIVALS</h2>
      <h4 className='text-2xl mb-10'>Explore our new arrivals</h4>

     <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full justify-items-center mt-10 md:mt-0'>
      {homeBooks ?.length>0 ? homeBooks?.map((item)=>(

          <div key={item?.id} className='p-3 shadow me-2 w-full max-w-[225px] h-[420px]'>
    <img src={item?.imageurl} className='w-full h-[280px] object-cover' />
    <div className='flex justify-center flex-col items-center mt-3'>
      <p className='text-blue-700 text-sm'>{item?.author}</p>
      <p className='text-base'>{item?.title}</p>
      <button className='w-full py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white mt-1 transition'>
        <span className='text-sm'>Buy - ${item?.dprice}</span>
      </button>
    </div>
  </div>

      ))
    
      :
      <p>Loading.....</p>
    }

  

  

</div>





        <div className='flex justify-center items-center my-10'>
          <Link to={'all-books'}><button className='px-3 py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white'>Explore More</button></Link>
        </div>


      
    </section>










    {/* authors */}
   <section className="flex justify-center items-center flex-col py-10 px-5 md:px-5">
  <h2 className="text-2xl text-center">FEATURED AUTHORS</h2>
  <h4 className="text-2xl text-center mt-2">Captivates with every word</h4>

  <div className="md:grid grid-cols-3 gap-6 mt-6 w-full max-w-7xl">
    <div className="col-span-2">
      <p className='text-left'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia vel animi veniam sapiente delectus perferendis, incidunt eum eaque quia doloremque ipsum deleniti quod, adipisci praesentium cupiditate ad dolores aliquid officiis!
      </p>
      <p className="mt-2">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptas quo doloribus voluptatibus consectetur omnis maiores repudiandae sit repellat rem vel. Consequatur inventore cum dolorum eaque hic. Quibusdam doloremque accusamus numquam.
      </p>
    </div>

    <div className="flex justify-center mt-6 md:mt-0">
      <img
        src="https://thumbs.dreamstime.com/b/tablet-portrait-creative-business-man-office-research-publication-book-author-pen-story-technology-happy-face-357048320.jpg"
        alt="Author"
        className="w-48 sm:w-64 md:w-72 lg:w-80 xl:w-[300px] h-auto max-h-[450px] object-cover rounded"
      />
    </div>
  </div>
</section>







 {/* Testimonials */}
    <section className='flex justify-center items-center flex-col md:p-10 md:px-5 p-5'>
  <h2 className='text-2xl'>TESTIMONIALS</h2>
  <h4 className='text-2xl'>See what others are saying</h4>

  <div className='md:grid grid-cols-5 gap-6 mt-6 w-full'>
    <div></div> 

    <div className='col-span-3 flex flex-col items-center text-center w-full'>
      <img 
        src="https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000" 
        alt="" 
        className="rounded-full w-80 h-80 object-cover" 
      />
      <h2 className='mt-4 text-2xl'>Ken Thomas</h2>
      <p className='mt-4 max-w-3xl text-left'>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi sint temporibus iste quis. Quo sequi totam dolorem molestiae autem veritatis ducimus vel, quas corporis in harum qui ex iste voluptates.
      </p>
    </div>

    <div></div> 
  </div>
</section>

    <ToastContainer theme="colored" position="top-center" autoClose={2000}/>

<Footer/>

    </>
  )
}

export default Home