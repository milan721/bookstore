import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram } from '@fortawesome/free-brands-svg-icons'
import { faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faFacebook } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight'

const Footer = () => {
  return (
    <>
    <div className='md:flex justify-between px-5 py-6 bg-blue-950 text-white gap-x-24'>
      <div className='flex flex-col flex-1 text-left'>
        <h3 className='text-white'>ABOUT US</h3>
        <p className='text-white mt-2'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus dolores minima, temporibus fuga eveniet impedit perferendis suscipit in asperiores delectus, sint placeat praesentium fugit vero itaque molestiae atque natus corrupti.</p>
      </div>

      <div className='items-center justify-center '>
        <h3 className='text-white mt-4 '>NEWSLETTER</h3>
        <p className='text-white mt-2'>Stay updated with our latest trends</p>
        <input type="text" placeholder='Email ID' className='rounded border p-1 mt-2' style={{background:'white', color:'black'}} />
        <span className='bg-yellow-400 p-1 ms-1 rounded border border-yellow-400'><FontAwesomeIcon icon={faArrowRight} /></span>
      </div>

      <div className='items-center justify-center me-3'>
        <h3 className='text-white mt-4'>FOLLOW US</h3>
        <p className='text-white mt-2'>Let us be social</p>
        <div className='mt-2'>
          <FontAwesomeIcon icon={faInstagram} className='me-3' style={{color:'white'}} />
          <FontAwesomeIcon icon={faXTwitter} className='me-3' style={{color:'white'}} />
          <FontAwesomeIcon icon={faFacebook} className='me-3' style={{color:'white'}} />
        </div>
      </div>


    </div>
    <div className='bg-gray-900 p-2'>
      <p className='text-center text-white'>Copyright@2025. All rights reserved</p>
    </div>
    </>
  )
}

export default Footer