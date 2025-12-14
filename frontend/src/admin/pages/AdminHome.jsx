import React from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSideBar from '../components/AdminSideBar'
import { Pie, PieChart, ResponsiveContainer } from 'recharts'
import { BarChart, Legend, XAxis, YAxis, CartesianGrid, Tooltip, Bar } from 'recharts';

const AdminHome = () => {
  const data = [
  {
    name: 'Page A',
    uv: 4000,
    pv: 2400,
  },
  {
    name: 'Page B',
    uv: 3000,
    pv: 1398,
  },
  {
    name: 'Page C',
    uv: 2000,
    pv: 9800,
  },
  {
    name: 'Page D',
    uv: 2780,
    pv: 3908,
  },
  {
    name: 'Page E',
    uv: 1890,
    pv: 4800,
  },
  {
    name: 'Page F',
    uv: 2390,
    pv: 3800,
  },
  {
    name: 'Page G',
    uv: 3490,
    pv: 4300,
  },
];

const data01 = [
  { name: 'Group A', value: 400 },
  { name: 'Group B', value: 300 },
  { name: 'Group C', value: 300 },
  { name: 'Group D', value: 200 },
  { name: 'Group E', value: 278 },
  { name: 'Group F', value: 189 },
];

const data02 = [
  { name: 'Group A', value: 2400 },
  { name: 'Group B', value: 4567 },
  { name: 'Group C', value: 1398 },
  { name: 'Group D', value: 9800 },
  { name: 'Group E', value: 3908 },
  { name: 'Group F', value: 4800 },
];
  
  return (
    <>
    <AdminHeader/>
    <div className="grid grid-cols-[1fr_4fr]">
      <div className="bg-blue-100 flex flex-col items-center">
        <AdminSideBar/>

      </div>
      <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full justify-items-center mt-10 mb-10 px-10 md:mt-0'>

    <div className='p-3 flex justify-center items-center shadow me-2 w-full mt-10 max-w-[425px] h-[125px] bg-blue-500'>
    
    
    <div className='flex justify-center flex-col items-center mt-3'>
      <p className='text-white text-base'>Robert T. Kiyosaki</p>
      <p className='text-base text-white'>100+</p>
      
    </div>
  </div>

  
    <div className='p-3 flex justify-center items-center shadow me-2 w-full mt-10 max-w-[425px] h-[125px] bg-green-500'>
    
    
    <div className='flex justify-center flex-col items-center mt-3'>
      <p className='text-white text-base'>Robert T. Kiyosaki</p>
      <p className='text-base text-white'>100+</p>
      
    </div>
  </div>



    <div className='p-3 flex justify-center items-center shadow me-2 w-full mt-10 max-w-[425px] h-[125px] bg-yellow-500'>
    
    
    <div className='flex justify-center flex-col items-center mt-3'>
      <p className='text-white text-base'>Robert T. Kiyosaki</p>
      <p className='text-base text-white'>100+</p>
      
    </div>
  </div>

   <div className='md:grid grid-cols-2 mt-10'>
     <div className='w-full h-80'>
      <ResponsiveContainer width='100%' height='100%'> {/* make the barchart responsive with parent tag */}
        <BarChart style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }} responsive data={data}> {/*indicates the chart data attribute hold the data to be displayed */}
        <CartesianGrid strokeDasharray="3 3" />
        {/* grid dash 3px 3px gap */}
        <XAxis dataKey="name" /> {/* x axis */}
        <YAxis width="auto" /> {/* y axis related data displayed */}
        <Tooltip /> {/* indicates data -square */}
        <Legend /> {/* data to be fetched with the help of legend */}
        <Bar dataKey="pv" fill="#8884d8"  />
        <Bar dataKey="uv" fill="#82ca9d"  />
        {/* style, indicates the bar datakey ie the data to display */}
      </BarChart>
      </ResponsiveContainer>
     </div>
   </div>

   <div className='w-full h-80'>
     <ResponsiveContainer width='100%' height='100%'>
       <PieChart
      style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
      responsive
      margin={{ top: 50, right: 50, bottom: 50, left: 50 }}
    >
      <Pie
        data={data01}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius="50%"
        fill="#8884d8"
        
      />
      <Pie
        data={data02}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        innerRadius="60%"
        outerRadius="80%"
        fill="#82ca9d"
        label
        
      />
    </PieChart>
     </ResponsiveContainer>
   </div>


</div>

    </div>
    <Footer/>
    </>
  )
}

export default AdminHome