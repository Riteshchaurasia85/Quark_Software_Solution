import emailjs from "emailjs-com";
import { useRef } from "react";

export const Contact = () => {

   const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,     
        import.meta.env.VITE_TEMPLATE_ID,  
        form.current,
        import.meta.env.VITE_PUBLIC_KEY
      )
      .then(
        () => {
          alert("Message Sent Successfully!");
        },
        (error) => {
          alert("Failed to send message.");
        }
      );
  };

  return (
    <div className="container w-full min-h-screen flex flex-col md:pl-[200px] items-center justify-center px-4 pt-[50px]">
      <h1 className="text-gray-800 font-semibold text-2xl sm:text-3xl mb-6 text-center">
        LET'S START THE CONVERSATION
      </h1>

      <div className="w-full max-w-4xl shadow-lg bg-slate-100 p-6 rounded-lg">
        <form ref={form} onSubmit={sendEmail} action="" className="flex flex-col space-y-6">
          
          {/* Name and Phone */}
          <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            <div className="w-full">
              <label className="text-lg font-semibold">Name</label>
              <input
                type="text"
                name="user_name"
                placeholder="Enter your name"
                className="w-full outline-none border-b-2 border-gray-400 p-2 rounded-md"
              />
            </div>
            <div className="w-full">
              <label className="text-lg font-semibold">Phone Number</label>
              <input
                type="text"
                name="user_phone"
                placeholder="Enter your phone number"
                className="w-full outline-none border-b-2 border-gray-400 p-2 rounded-md"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-lg font-semibold">Email Address</label>
            <input
              type="email"
              name="user_email"
              placeholder="Enter your email address"
              className="w-full outline-none border-b-2 border-gray-400 p-2 rounded-md"
            />
          </div>

          {/* Services and Budget */}
          <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            <div className="w-full">
              <label className="text-lg font-semibold">Services?</label>
              <select name="user_service" className="w-full outline-none border-b-2 border-gray-400 p-3 rounded-lg">
                <option value="">What are you looking for?</option>
                <option value="web">Web Development</option>
                <option value="app">App Development</option>
                <option value="uiux">UI/UX Design</option>
                <option value="seo">SEO Services</option>
              </select>
            </div>
            <div className="w-full">
              <label className="text-lg font-semibold">Budget?</label>
              <select name="user_budget" className="w-full outline-none border-b-2 border-gray-400 p-3 rounded-lg">
                <option value="">Select your budget</option>
                <option value="low">Below $500</option>
                <option value="medium">$500 - $2000</option>
                <option value="high">$2000+</option>
              </select>
            </div>
          </div>

          {/* Requirements */}
          <div>
            <label className="text-lg font-semibold">Describe your Requirements</label>
            <textarea
              name="user_message"
              placeholder="Describe your Requirements"
              className="w-full outline-none border-b-2 border-gray-400 p-2 rounded-md min-h-[100px]"
            />
          </div>

          {/* Checkbox */}
          <div className="flex items-center space-x-2">
            <input type="checkbox" />
            <label className="text-sm md:text-base font-semibold">
              I agree with the Privacy Policy & <span className="text-blue-700">Terms and Conditions.</span>
            </label>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="self-start bg-blue-600 font-semibold text-white py-2 px-6 rounded-lg shadow-lg hover:opacity-90 transition duration-200"
          >
            SEND
          </button>
        </form>
      </div>
    </div>
  );
};
