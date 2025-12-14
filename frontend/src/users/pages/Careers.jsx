import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faXmark } from "@fortawesome/free-solid-svg-icons";

const Careers = () => {
  const [modelStatus, setModelStatus] = useState(false);
  return (
    <>
      <Header />
      <div className="mt-5 px-4 md:px-8">
        <h1 className="text-2xl md:text-3xl text-center">Careers</h1>
        <p className="mt-3 text-center text-sm md:text-base">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis
          natus ducimus fugit atque doloremque unde quasi saepe voluptates hic
          sed, assumenda cumque ex adipisci a illum asperiores debitis sunt
          tempora. Modi labore officia iste eius ab, molestias, eum expedita
          quisquam tempora delectus, illum ipsa doloremque dolorem magnam
          repellendus? Odio hic magni culpa error possimus dolore excepturi non
          quas cum quos.
        </p>

        <h2 className="text-xl md:text-2xl text-center mt-10">
          Current Openings
        </h2>

        <div className="flex flex-row md:flex-row gap-4 my-8 justify-center items-center">
          <input
            type="text"
            placeholder="Job Title"
            className="border border-gray-200 placeholder-gray-400 p-2 ms-4 w-full md:w-1/4"
          />
          <button className="bg-green-700 text-white py-2 px-4 shadow hover:border hover:border-green-700 hover:text-green-700 hover:bg-white transition">
            Search...
          </button>
        </div>

        <div className="flex justify-center items-center mt-10 mb-10 px-4 md:px-0">
          <div className="bg-gray-100 border shadow p-5 w-full md:w-[1000px]">
            <div className="flex flex-row md:flex-row justify-between items-start md:items-center mb-4">
              <span className="text-lg font-semibold">Job Title</span>
              <button
                className=" md:mt-0 bg-blue-700 text-white py-2 px-4 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white transition"
                onClick={() => setModelStatus(true)}
              >
                Apply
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
      </div>

      {/* modal */}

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
                  <div className="grid grid-cols-2">
                    <div className="p-3">
                      <div className="mb-3">
                        <input
                          type="text"
                          placeholder="Full Name"
                          className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                        />
                      </div>
                      <div className="mb-3">
                        <input
                          type="text"
                          placeholder="Email Id"
                          className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                        />
                      </div>
                    </div>

                    <div className="p-3">
                      <div className="mb-3">
                        <input
                          type="text"
                          placeholder="Qualification"
                          className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                        />
                      </div>
                      <div className="mb-3">
                        <input
                          type="text"
                          placeholder="Phone"
                          className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-3 px-3 w-full">
                    <textarea
                      placeholder="Cover Letter"
                      className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                    ></textarea>
                  </div>

                  <div className="mb-3 px-3 w-full">
                    <p className="Wtext-gray-400 mb-1.5">Resume</p>
                    <input
                      type="file"
                      id="fileInput"
                      className=" border border-gray-400 rounded placeholder-gray-500 w-full file:bg-gray-400 file:p-2 file:text-white"
                    />
                  </div>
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

      <Footer />
    </>
  );
};

export default Careers;
