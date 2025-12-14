import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons'

const Contacts = () => {
  return (
    <>
      <Header />
      <div className='mt-5 px-4 md:px-8'>
        <h1 className='text-2xl md:text-3xl text-center'>Contacts</h1>
        <p className='mt-3 text-center text-sm md:text-base'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis natus ducimus fugit atque doloremque unde quasi saepe voluptates hic sed, assumenda cumque ex adipisci a illum asperiores debitis sunt tempora.
          Modi labore officia iste eius ab, molestias, eum expedita quisquam tempora delectus, illum ipsa doloremque dolorem magnam repellendus? Odio hic magni culpa error possimus dolore excepturi non quas cum quos.
        </p>

        {/* Contact Icons Section */}
        <div className='grid grid-cols-1 md:grid-cols-3 justify-center items-center text-center mt-7 gap-6'>
          <div className='flex justify-center items-center text-sm md:text-base'>
            <FontAwesomeIcon icon={faLocationDot} />
            <span className='ml-2'>123 Main Street, Apt 4B, Anytown, CA 91234</span>
          </div>
          <div className='flex justify-center items-center text-sm md:text-base'>
            <FontAwesomeIcon icon={faPhone} />
            <span className='ml-2'>+91 8945356215</span>
          </div>
          <div className='flex justify-center items-center text-sm md:text-base'>
            <FontAwesomeIcon icon={faEnvelope} />
            <span className='ml-2'>bootstore@gmail.com</span>
          </div>
        </div>

        {/* Form and Map Section */}
        <div className='grid grid-cols-1 md:grid-cols-2 justify-center gap-4 items-center mt-20 mb-20 px-4 md:px-0'>

          {/* Message Form */}
          <div className='flex justify-center items-center'>
            <div className='justify-center p-5 rounded items-center text-center bg-gray-400 w-full max-w-[500px]'>
              <h3 className='text-white font-medium text-lg md:text-xl'>Send me Message</h3>
              <div className='mt-4'>
                <input
                  type="text"
                  placeholder='Name'
                  className='p-2 w-full rounded placeholder-gray-600 bg-white'
                />
              </div>
              <div className='mt-4'>
                <input
                  type="text"
                  placeholder='Email Id'
                  className='p-2 w-full rounded placeholder-gray-600 bg-white'
                />
              </div>
              <div className='mt-4'>
                <textarea
                  type="text"
                  placeholder='Message'
                  className='p-2 w-full rounded placeholder-gray-600 bg-white'
                />
              </div>
              <div className='w-full rounded py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white mt-4 transition'>
                <button>Send</button>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className='flex justify-center items-center w-full'>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20233028.134541474!2d-40.27779839999997!3d51.75402859999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876c6aed7aaaaab%3A0xb440771d5fb5fa69!2sBodleian%20Old%20Library!5e0!3m2!1sen!2sin!4v1760456231217!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Library Location"
              className='w-full max-w-[600px] h-[300px] md:h-[325px] border-2 border-black'
            ></iframe>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Contacts
