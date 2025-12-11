import img1 from '../assets/img-1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import { Link } from "react-scroll"

export const Portfolio = () => {
   const images = [img1, img2, img3];

  return (
    <div className="container md:h-screen mx-auto px-4 sm:px-6 lg:px-10 w-full pt-24 sm:pt-32 flex flex-col items-start" id="project">

      {/* Title */}
      <h1 className="font-bold text-4xl text-center md:text-5xl mb-4 md:text-center text-gray-800  w-full">
        Our Portfolio
      </h1>

      {/* Description */}
      <div className="w-full md:w-2/3 lg:w-1/2 mb-8 text-center md:ml-[280px]">
        <p className="text-base  text-gray-800 md:text-[25px] font-normal text-xl">
          Crafting dynamic and user-centric,
digital solutions tailored to your unique needs.
        </p>
      </div>

      {/* Portfolio Cards */}
      <div className="w-full flex flex-wrap justify-center sm:justify-start gap-6 mb-10">
        {images.map((item, index) => (
          <div
            key={index}
            className="w-full xs:w-[280px] sm:w-[300px] md:w-[350px] bg-white space-y-4 p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 shadow-sm hover:shadow-lg transform hover:scale-105 transition duration-300"
          >
            <img
              src={item}
              alt={`Project ${index + 1}`}
              className="w-full h-48 object-cover rounded-md"
            />
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="w-full flex justify-center sm:justify-start">
        <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500}>
          <button className="bg-blue-800 text-white px-6 py-3 text-[15px] font-bold rounded-md hover:bg-blue-700 transition duration-300">
            <a href="https://github.com/Riteshchauasia85/">View more</a>
          </button>
        </Link>
      </div>
    </div>
  );
};
