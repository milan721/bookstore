import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram } from '@fortawesome/free-brands-svg-icons'
import { faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faAddressCard,faPowerOff} from '@fortawesome/free-solid-svg-icons'
import { faBars,faUser } from '@fortawesome/free-solid-svg-icons'
import { faFacebook } from '@fortawesome/free-brands-svg-icons'
import { Link } from 'react-router-dom'
const Header = () => {
  const [status,setStatus] = useState(false)
  const [ dropDownStatus, setDropDownStatus] = useState(false)
  const [token, setToken] = useState('')


  useEffect(()=>{
    const token = sessionStorage.getItem('token')
    setToken(token)
  },[])

  console.log(token);
  








  return (
    <>
    <div className='md:grid grid-cols-3 p-3'>
      <div className='flex items-center'>
        <img src="https://i.pinimg.com/736x/12/f3/f4/12f3f4ecc8d00b48041062625fa9ebed.jpg" alt="" style={{width:'80px',height:'80px'}} />
        <h1 className='text-5xl md:hidden ms-2'>Book Store</h1>
      </div>
      <div className='md:flex justify-center items-center hidden'>
        <h1 className='text-5xl'>Book Store</h1>
      </div>
      <div className='md:flex justify-end items-center hidden'>
        <FontAwesomeIcon icon={faInstagram} className='me-3' />
        <FontAwesomeIcon icon={faXTwitter} className='me-3' />
        <FontAwesomeIcon icon={faFacebook} className='me-3' />

        <Link to={'/login'}><button className='border border-black rounded px-3 py-2 ms-3'><FontAwesomeIcon icon={faUser} className='me-2' /> Login</button></Link>




{/* Dropdown */}

<div className="relative inline-block text-left"> <div>
<button type="button" className="inline-flex w-full items-center justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900  hover:bg-gray-50" id="menu-button" aria-expanded="true" aria-haspopup="true" onClick={()=>setDropDownStatus(!dropDownStatus)}>

<img src="https://www.iconpacks.net/icons/2/free-user-icon-3297-thumb.png" alt="" style={{width:'40px',height:'40px'}}/>
</button> 
</div>



{dropDownStatus && <div
className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md I bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden" role="menu" aria-orientation="vertical" aria-labelledby="menu-button" tabIndex="-1">

<div className="py-1" role="none"> 
  <Link to={'/profile'}>
<p
className="block px-4 py-2 text-sm text-gray-700" role="menuitem" tabIndex="-1" id="menu-iten-0">

<FontAwesomeIcon icon={faAddressCard} className="me-2" />{" "} Profile

</p> 

</Link> 
<button
className="block px-4 py-2 text-sm text-gray-700" role="menuitem" tabIndex="-1" id="menu-item-1">
<FontAwesomeIcon icon={faPowerOff} className="me-2" /> Logout
</button>
</div> </div>} </div>





        {/* <img src="https://www.iconpacks.net/icons/2/free-user-icon-3297-thumb.png" alt="" style={{width:'40px',height:'40px'}}/>





        <img src="https://www.iconpacks.net/icons/2/free-user-icon-3297-thumb.png" alt="" style={{width:'40px',height:'40px'}}/> */}























      </div>
    </div>

    <nav className='p-3 w-full bg-gray-900 text-white md:flex justify-center'>
      <div className='flex justify-between px-3 md:hidden'>
        <span onClick={()=>setStatus(!status)} className='text-2xl'><FontAwesomeIcon icon={faBars} /></span>
        {/* <Link to={'/login'}><button className='border border-black rounded px-3 py-2 ms-3'><FontAwesomeIcon icon={faUser} className='me-2' /> Login</button></Link> */}
        <button type="button" className="inline-flex  items-center justify-center gap-x-1.5 rounded-md   text-sm font-semibold text-gray-900  " id="menu-button" aria-expanded="true" aria-haspopup="true" onClick={()=>setDropDownStatus(!dropDownStatus)}>

<img src="https://www.iconpacks.net/icons/2/free-user-icon-3297-thumb.png" alt="" style={{width:'40px',height:'40px'}}/>
</button> 

{dropDownStatus && <div
className="absolute right-0 z-10 mt-11.5 w-56 origin-top-right rounded-md I bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden" role="menu" aria-orientation="vertical" aria-labelledby="menu-button" tabIndex="-1">

<div className="py-1" role="none"> 
  <Link to={'/profile'}>
<p
className="block px-4 py-2 text-sm text-gray-700" role="menuitem" tabIndex="-1" id="menu-iten-0">

<FontAwesomeIcon icon={faAddressCard} className="me-2" />{" "} Profile

</p> 

</Link> 
<button
className="block px-4 py-2 text-sm text-gray-700" role="menuitem" tabIndex="-1" id="menu-item-1">
<FontAwesomeIcon icon={faPowerOff} className="me-2" /> Logout
</button>
</div> </div>}

      </div>
      <ul className={status? 'md:flex':'md:flex justify-center hidden'}>
        <Link to={'/'}><li className='mx-4 mt-3 md:mt-0'>Home</li></Link>
        <Link to={'/all-books'}><li className='mx-4 mt-3 md:mt-0'>Books</li></Link>
        {/* <Link to={'/careers'}><li className='mx-4 mt-3 md:mt-0'>Carrers</li></Link> */}
        <Link to={'/contacts'}><li className='mx-4 mt-3 md:mt-0'>Contact</li></Link>
      </ul>
    </nav>
    </>
  )
}

export default Header