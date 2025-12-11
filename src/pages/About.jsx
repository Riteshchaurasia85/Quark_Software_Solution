// About.jsx
import { NavLink } from "react-router-dom";
import image from "../assets/hero-img-2.jpg";
import image2 from "../assets/about_img.jpg";
import image3 from "../assets/about_img2.jpg";
import image4 from "../assets/about_img-3.jpg";

export const About = () => {
  return (
    <div
      className="container pt-[150px] md:pt-[100px] mx-auto w-full md:flex flex-wrap p-5"
      id="home"
    >
   
      <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6 items-center">
        <div className="space-y-6">
          <h1 className="md:text-[50px] text-xl leading-[60px] font-bold text-gray-800">
            Transforming{" "}
            <span className="text-blue-900">Digital Challenges</span> into
            Future Ready Solutions
          </h1>

          <p className="text-[18px] font-normal text-gray-700">
            Quark Software Solutions delivers high-quality web, mobile, cloud,
            and AI-driven products tailored for startups, enterprises, and
            growing businesses. We combine technology, creativity, and strategy
            to build innovative digital experiences.
          </p>

          <div>
            <button className="bg-blue-600 text-white font-semibold px-4 py-3 rounded-md hover:bg-blue-700 transition duration-300">
              <NavLink to="/contact">Contact Us</NavLink>
            </button>
          </div>
        </div>
      </div>

     
      <div className="pt-[10px] pl-[5px] w-full md:w-1/2 flex justify-center items-center">
        <img src={image} alt="" className="w-[700px] rounded-lg" />
      </div>

     
      <div className="w-full pt-[30px] md:flex flex-wrap p-5">
       
        <div className="md:w-[50%] w-full flex gap-3 items-center">
          <div className="w-[50%] bg-gray-200">
            <img
              src={image2}
              alt=""
              className="h-full w-full rounded-lg object-cover"
            />
          </div>

          <div className="w-[50%] bg-gray-200 mt-[40px]">
            <div className="h-[50%]">
              <img
                src={image3}
                alt=""
                className="h-full w-full rounded-lg object-cover"
              />
            </div>

            <div className="h-[50%] mt-[10px]">
              <img
                src={image4}
                alt=""
                className="h-full w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>

       
        <div className="md:w-[50%] w-full gap-2">
          <h1 className="text-gray-800 pl-[15px] font-bold text-3xl md:mt-[30px]">
            About Us
          </h1>
          <h1 className="text-gray-600 pl-[15px] font-bold text-3xl">
            Our Vision
          </h1>

          
          <div className="w-full flex justify-between p-5">
            <div>
              <h1 className="text-blue-600 text-4xl font-bold">1000+</h1>
              <p className="text-xl font-bold text-gray-600">
                Projects Completed
              </p>
            </div>

            <div>
              <h1 className="text-blue-600 text-4xl font-bold">1000+</h1>
              <p className="text-xl font-bold text-gray-600">
                Satisfied Clients
              </p>
            </div>

            <div>
              <h1 className="text-blue-600 text-4xl font-bold">50+</h1>
              <p className="text-xl font-bold text-gray-600">Mobile Apps</p>
            </div>
          </div>

         
          <p className="text-[18px] p-3 text-gray-600">
            Founded in 2016, Quark Software Solutions stands as a beacon of
            innovation and efficiency in the IT industry. By integrating
            extensive industry experience with advanced technology and
            state-of-the-art infrastructure, we offer tailored, business-centric
            solutions across various industry verticals. Our expertise lies in
            AI, IoT, Web Applications, Software Development, IT Consultancy,
            Mobile Applications, and Internet Marketing.
            <br />
            <br />
            Our vision is to deliver creative, high-quality, and tailor-made
            software solutions at an affordable cost. We aim to become a leading
            provider of innovative software, mobile applications, and website
            development services—empowering businesses to grow in the digital
            era. We strive to add value to the IT sector by staying at the
            forefront of technological advancements and delivering solutions
            built on trust, efficiency, and excellence.
          </p>
        </div>
      </div>
    </div>
  );
};
