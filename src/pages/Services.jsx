import desktop from '../assets/desktop.png'
import mobile from '../assets/phone.png'
import desktop1 from '../assets/UIUX_logo.png'
import desktop2 from '../assets/Freelancing_logo.png'
export const Services = () =>{
    return <div className='md:h-screen  container pt-[120px]  md:pt-[5px] w-full md:flex flex-col justify-center items-center flex-wrap' id='services'>
      <h1 className='font-bold text-gray-800 text-center text-[50px] md:pl-[150px]'>Our Services</h1>
      <div className='flex justify-start items-start flex-wrap md:justify-center md:items-start md:pl-[160px]'>
        <div className='h-150 w-full md:w-60 space-y-4  m-5 p-3 py-5 rounded-lg border-2 border-gray-400 hover:border-blue-500 shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300 cursor-pointer'>
        <img src={desktop} alt="" className='w-[80px]'/>
        <h1 className='font-bold text-xl'>Software Development</h1>
        <p>Build powerful digital solutions tailored for your business.</p>
      </div>
       <div className='h-[285px] w-full md:w-60 space-y-4  m-5 p-3 py-5 rounded-lg border-2 border-gray-400 hover:border-blue-500 shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300 cursor-pointer'>
         <img src={mobile} alt="" className='w-[80px]'/>
        <h1 className='font-bold text-[25px]'>Website Design</h1>
        <p>Create a modern, responsive and high-converting website</p>
      </div>
       <div className='h-[285px] w-full md:w-60 space-y-4  m-5 p-3 py-5 rounded-lg border-2 border-gray-400 hover:border-blue-500 shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300 cursor-pointer'>
         <img src={desktop1} alt="" className='w-[80px]'/>
        <h1 className='font-bold text-[25px]'>UI/UX & Graphics</h1>
        <p>Designs that deliver clarity, creativity and a seamless user experience.</p>
      </div>
       <div className='h-150 w-full md:w-60 space-y-4  m-5 p-3 py-5 rounded-lg border-2 border-gray-400 hover:border-blue-500 shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300 cursor-pointer'>
        <img src={desktop2} alt="" className='w-[80px]'/>
        <h1 className='font-bold text-xl'>Freelance/ Outsourcing</h1>
        <p>Designs that deliver clarity, creativity and a seamless user experience.</p>
      </div>
      </div>
      
    </div>
};