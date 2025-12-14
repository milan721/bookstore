import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faXmark } from '@fortawesome/free-solid-svg-icons'

const AdminCareers = () => {
  const [bookStatus, setBookStatus] = useState(true);
      const [userStatus, setUserStatus] = useState(false);
      const [modelStatus, setModelStatus] = useState(false);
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
            Job Post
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
            View Applicant
          </p>
      </div>


      {/* content */}

      {bookStatus &&         <div><div className="flex flex-row md:flex-row gap-4 my-8 justify-center items-center">
          <input
            type="text"
            placeholder="Job Title"
            className="border border-gray-200 placeholder-gray-400 p-2 ms-4 w-full md:w-1/4"
          />
          <button className="bg-green-700 text-white py-2 px-4 shadow hover:border hover:border-green-700 hover:text-green-700 hover:bg-white transition">
            Search...
          </button>

          <button className="bg-blue-700 text-white py-2 px-4 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white transition" onClick={() => setModelStatus(true)}>
            Add Job +
          </button>
        </div>

        <div className="flex justify-center items-center mt-10 mb-10 px-4 md:px-0">
          <div className="bg-gray-100 border shadow p-5 w-full md:w-[1000px]">
            <div className="flex flex-row md:flex-row justify-between items-start md:items-center mb-4">
              <span className="text-lg font-semibold">Job Title</span>
              <button
                className=" md:mt-0 bg-red-700 text-white py-2 px-4 shadow hover:border hover:border-red-700 hover:text-red-700 hover:bg-white transition"
                
              >
                Delete
              </button>
            </div>

            <hr className="border-gray-300 mb-4" />

            <div className="space-y-4 text-sm md:text-base">
              <p>
                <FontAwesomeIcon
                  icon={faLocationDot}
                  style={{ color: "blue" }}
                />{" "}
                Location
              </p>
              <p>Job Type: Senior Level</p>
              <p>Salary: 10lakhs</p>
              <p>Qualification: M-Tech/B-tech/BCA/MCA</p>
              <p>Experience: 5-7</p>
              <p>
                Description: Lorem ipsum dolor, sit amet consectetur adipisicing
                elit. Nihil laudantium culpa est voluptate fugit, facere
                accusamus eos sit voluptatum odit doloremque molestiae assumenda
                cupiditate quisquam sapiente voluptatibus hic? Temporibus,
                nostrum.
              </p>
            </div>
          </div>
        </div>
        </div>}

        {modelStatus && (
                <div
                  class="relative z-10"
                  aria-labelledby="modal-title"
                  role="dialog"
                  aria-modal="true"
                >
                  <div
                    className="fixed inset-0 bg-gray-500/75 transition-opacity"
                    aria-hidden="true"
                  ></div>
        
                  <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex md:min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                      <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                        {/* title*/}
                        <div className=" bg-gray-900 p-4 flex sm:px-6 justify-between">
                          {" "}
                          <h1 className="text-white text-2xl">Application form</h1>{" "}
                          <FontAwesomeIcon
                            icon={faXmark}
                            className=" text-white fa-2x"
                            onClick={() => setModelStatus(false)}
                          />
                        </div>
        
                        {/*  body */}
                        <div className=" bg-white px-4 pt-3 pb-4 sm:p-6 sm:pb-4">
                          <input
                                  type="text"
                                  placeholder="Job Title"
                                  className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                                />


                                <input
                                  type="text"
                                  placeholder="Location"
                                  className="p-2 mt-4 border border-gray-400 rounded placeholder-gray-500 w-full"
                                />


                                <input
                                  type="text"
                                  placeholder="Job Type"
                                  className="p-2 mt-4 border border-gray-400 rounded placeholder-gray-500 w-full"
                                />

                                <input
                                  type="text"
                                  placeholder="Salary"
                                  className="p-2 mt-4 border border-gray-400 rounded placeholder-gray-500 w-full"
                                />

                                <input
                                  type="text"
                                  placeholder="Qualification"
                                  className="p-2 mt-4 border border-gray-400 rounded placeholder-gray-500 w-full"
                                />

                                <input
                                  type="text"
                                  placeholder="Experience"
                                  className="p-2 mt-4 border border-gray-400 rounded placeholder-gray-500 w-full"
                                />


                          <textarea
                                  type="text"
                                  placeholder="Description"
                                  className="p-2 mt-4 border border-gray-400 rounded placeholder-gray-500 w-full"
                                />
        
                          
                          
                        </div>
                        {/* footer of modal  */}
                        <div class=" bg-gray-200 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                          {" "}
                          <button
                            type="button"
                            class="inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-white sm:ml-3 sm:w-auto hover:text-black hover:border hover:border-gray-300"
                          >
                            Submit
                          </button>
                          <button
                            type="button"
                            class="mt-3 inline-flex w-full justify-center rounded-md bg-orange-500 px-3 py-2 text-sm font-semibold text-white shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50 sm:mt-0 sm:w-auto hover:text-black"
                          >
                            Reset
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}



 {userStatus &&         <div className='p-5'>

   <table
      style={{
        borderSpacing: '10px',
        border: '2px solid black',
        width: '100%',
        backgroundColor: '#f9f9f9',
      }}
    >
      <thead style={{ backgroundColor: '#4A90E2', color: 'white' }}>
        <tr>
          <th style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Sl</th>
          <th style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Job Title</th>
          <th style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Name</th>
          <th style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Qualification</th>
          <th style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Email</th>
          <th style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Phone</th>
          <th style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Cover Letter</th>
          <th style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Resume</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>1</td>
          <td style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Alice Johnson</td>
          <td style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>alice@example.com</td>
          <td style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>+1234567890</td>
          <td style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Admin</td>
          <td style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Active</td>
          <td style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>2023-01-15</td>
          <td style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>Resume</td>
        </tr>
         </tbody>
    </table>




</div>}

    </div>

    </div>
    <Footer/>
    </>
  )
}

export default AdminCareers