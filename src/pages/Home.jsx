import { About } from "./About";
import { Portfolio } from "./Portfolio";
import { Services } from "./Services";
import { Faq } from "./Faq";
import { Contact } from "./Contact";

export const Home = () =>{
  return <>
  <div className="space-y-5">
   
  <About/>
  <Services/>
  <Portfolio/>
  <Faq/>
  <Contact/>

  </div>
  
  </>
};