import React from "react";
import "./App.css";
import heroImage from "./assets/bank-hero.PNG";
import robot from "./assets/robot.png";
import bill from "./assets/bill.png";
import card from "./assets/card.png";
import people1 from "./assets/people01.png";
import people2 from "./assets/people02.png";
import people3 from "./assets/people03.png";
import pic from "./assets/pic.png";


export default function App() {
  return (
    <div>
      {/* NAVBAR */}
      <header className="text-gray-400 bg-gray-900 body-font">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <a className="flex title-font font-medium items-center text-white mb-4 md:mb-0">
         
            <span className="ml-3 text-5xl">
              <span className="text-blue-500">B</span>ank<span className="text-blue-500 ">.</span>
            </span>
          </a>

          <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-white justify-center gap-10 font-bold">
            <a className="mr-5 hover:text-white link">About Us</a>
            <a className="mr-5 hover:text-white link">Our App</a>
            <a className="mr-5 hover:text-white link">Team</a>
            <a className="mr-5 hover:text-white link">Contacts</a>
          </nav>

          <button className="inline-flex items-center border-1 py-3 px-5 hover:bg-white hover:text-blue-800 hover:font-bold rounded-[10px] text-white mr-[70px] btn">
            Join Us
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="text-gray-400 bg-gray-900 body-font mt-[-20px] " >
        <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center ">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:text-left items-center md:items-start text-center mb-16 md:mb-0 ml-10">
            <h1 className="title-font sm:text-4xl lg:text-7xl mb-4 font-bold text-white mt-[-50px] ">
              Banking Has
              <br className="hidden lg:inline-block" />
              Become <span className="text-blue-500">easy</span>
            </h1>

            <p className="mb-8 leading-relaxed mt-2 text-base">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quo asperiores, cum laudantium saepe voluptates exercitationem quisquam! Ipsam sint aperiam quia laboriosam ducimus, reiciendis quis, fugit maxime illo similique cum ea.
            </p>

            <div className="flex justify-center">
              <button className="inline-flex text-white bg-blue-500 py-5 px-6 rounded-[24px] text-lg btn">
                Let's get started
              </button>
              
            </div>
          </div>

          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
            <img
              className="object-cover object-center rounded pic "
              alt="hero"
              src= {heroImage}
            />
          </div>
        </div>
      </section>

      {/* {3rd section} */}
      <section class="text-gray-400 bg-gray-900 body-font" >
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center mt-[-50px]">
    <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 md:mb-0 mb-10">
      <img class="object-cover object-center rounded" alt="hero" src={robot}/>
    </div>
    <div class="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
      <h1 class="title-font sm:text-4xl lg:text-6xl mb-6 font-bold text-white main">The Next 
        <br /><span className="text-[#33bbcf] ">Generation</span>
        <br class="hidden lg:inline-block"/>Payment Method
      </h1>
      <p class="mb-8 leading-relaxed lg:text-xl text-base">Our team of experts uses a methodology to identify the credit cards most likely to fit your needs. We examine annual percentage rates, annual fees.</p>
      <div class="flex justify-center">
        <button class="inline-flex text-white bg-blue-500 border-0 py-3 px-6 focus:outline-none hover:bg-indigo-600 rounded-[12px] text-lg btn">21 % discount</button>
        
      </div>
    </div>
  </div>
</section>
{/* {4th sec} */}

<section class="text-gray-400 bg-gray-900 body-font" data-aos="fade-right"  data-aos-delay="100">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-wrap -m-4 text-center">
      <div class="p-4 sm:w-1/4 w-1/2 ">
        <h2 class="title-font font-medium sm:text-4xl text-3xl text-white ">3000+</h2>
        <p class="leading-relaxed text-blue-500">Users Active</p>
      </div>
      <div class="p-4 sm:w-1/4 w-1/2 btn">
        <h2 class="title-font font-bold sm:text-4xl text-3xl text-blue-500 ">1.8K</h2>
        <p class="leading-relaxed text-white ">Subscribes</p>
      </div>
      <div class="p-4 sm:w-1/4 w-1/2 ">
        <h2 class="title-font font-medium sm:text-4xl text-3xl text-white">35M</h2>
        <p class="leading-relaxed">Downloads</p>
      </div>
      <div class="p-4 sm:w-1/4 w-1/2 btn">
        <h2 class="title-font font-bold sm:text-4xl text-3xl text-blue-500">430M</h2>
        <p class="leading-relaxed text-white">Transaction</p>
      </div>
    </div>
  </div>
</section>

{/* {5th sec} */}

<section class="text-gray-400 bg-gray-900 body-font" >
  <div class="container px-5 py-24 mx-auto flex flex-wrap">
    <div class="lg:w-1/2 w-full mb-10 lg:mb-0 rounded-lg overflow-hidden " data-aos="fade-right"  data-aos-delay="300">
      <img alt="feature" class="object-cover object-center h-100 w-full" src={pic} />
    </div>
    <div class="flex flex-col flex-wrap lg:py-6 -mb-10 lg:w-1/2 lg:pl-12 lg:text-left text-center" data-aos="fade-left"  data-aos-delay="400">
      <div class="flex flex-col mb-10 lg:items-start items-center">
        <div class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-gray-800 text-[#33bbcf] font-bold mb-5 btn ">
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-8 h-8 " viewBox="0 0 24 24">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
          </svg>
        </div>
        <div class="flex-grow">
          <h2 className="text-white text-xl title-font font-medium mb-3">100% secured</h2>
          <p class="leading-relaxed text-base">Blue bottle crucifix vinyl post-ironic four dollar toast vegan taxidermy. Gastropub indxgo juice poutine.</p>
          <a class="mt-3 text-[#33bbcf] inline-flex items-center font-bold">Learn More
            <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </div>
      <div class="flex flex-col mb-10 lg:items-start items-center">
        <div class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-gray-800 text-[#33bbcf] font-bold mb-5 btn">
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-8 h-8" viewBox="0 0 24 24">
            <circle cx="6" cy="6" r="3"></circle>
            <circle cx="6" cy="18" r="3"></circle>
            <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"></path>
          </svg>
        </div>
        <div class="flex-grow">
          <h2 class="text-white text-xl title-font font-bold mb-3">Rewards</h2>
          <p class="leading-relaxed text-base">Blue bottle crucifix vinyl post-ironic four dollar toast vegan taxidermy. Gastropub indxgo juice poutine.</p>
          <a class="mt-3 text-[#33bbcf] font-bold inline-flex items-center">Learn More
            <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </div>

    </div>
  </div>
</section>


{/* {6th sec} */}

<section class="text-gray-400 bg-gray-900 body-font" data-aos="fade-up"  data-aos-delay="400">
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
      <img class="object-cover object-center rounded" alt="hero" src={ bill}/>
    </div>
    <div class="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
      <h1 class="title-font sm:text-4xl lg:text-6xl mb-4 font-bold text-white main">Easily Control Your 
        <br /> <span className="text-[#33bbcf] ">Billing & Invoices</span> 
      </h1>
      <p class="mb-8 leading-relaxed text-base text-white ">Chillwave portland ugh, knausgaard fam polaroid iPhone. Man braid swag typewriter affogato, hella selvage wolf narwhal dreamcatcher.</p>
      <div class="flex w-full md:justify-start justify-center items-end">
        <div class="relative mr-4 lg:w-full xl:w-1/2 w-2/4">
          <label for="hero-field" class="leading-7 text-sm text-gray-400">Placeholder</label>
          <input type="text" id="hero-field" name="hero-field" class="w-full bg-gray-800 rounded border bg-opacity-40 border-gray-700 focus:ring-2 focus:ring-indigo-900 focus:bg-transparent focus:border-indigo-500 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
        </div>
        <button class="inline-flex text-white bg-[#33bbcf] border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded-[12px] text-lg btn">Send</button>
      </div>
      <p class="text-sm mt-2 text-gray-500 mb-8 w-full">Neutra shabby chic ramps, viral fixie.</p>
      <div class="flex lg:flex-row md:flex-col text-gray-300">
        <button class="bg-black inline-flex py-3 px-5 rounded-lg items-center hover:bg-gray-700 hover:text-white focus:outline-none ">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="w-6 h-6" viewBox="0 0 512 512">
            <path d="M99.617 8.057a50.191 50.191 0 00-38.815-6.713l230.932 230.933 74.846-74.846L99.617 8.057zM32.139 20.116c-6.441 8.563-10.148 19.077-10.148 30.199v411.358c0 11.123 3.708 21.636 10.148 30.199l235.877-235.877L32.139 20.116zM464.261 212.087l-67.266-37.637-81.544 81.544 81.548 81.548 67.273-37.64c16.117-9.03 25.738-25.442 25.738-43.908s-9.621-34.877-25.749-43.907zM291.733 279.711L60.815 510.629c3.786.891 7.639 1.371 11.492 1.371a50.275 50.275 0 0027.31-8.07l266.965-149.372-74.849-74.847z"></path>
          </svg>
          <span class="ml-4 flex items-start flex-col leading-none">
            <span class="text-xs text-gray-400 mb-1">GET IT ON</span>
            <span class="title-font font-medium">Google Play</span>
          </span>
        </button>
        <button class="bg-black inline-flex py-3 px-5 rounded-lg items-center hover:bg-gray-700 hover:text-white focus:outline-none lg:ml-4 md:ml-0 ml-4 md:mt-4 mt-0 lg:mt-0">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="w-6 h-6" viewBox="0 0 305 305">
            <path d="M40.74 112.12c-25.79 44.74-9.4 112.65 19.12 153.82C74.09 286.52 88.5 305 108.24 305c.37 0 .74 0 1.13-.02 9.27-.37 15.97-3.23 22.45-5.99 7.27-3.1 14.8-6.3 26.6-6.3 11.22 0 18.39 3.1 25.31 6.1 6.83 2.95 13.87 6 24.26 5.81 22.23-.41 35.88-20.35 47.92-37.94a168.18 168.18 0 0021-43l.09-.28a2.5 2.5 0 00-1.33-3.06l-.18-.08c-3.92-1.6-38.26-16.84-38.62-58.36-.34-33.74 25.76-51.6 31-54.84l.24-.15a2.5 2.5 0 00.7-3.51c-18-26.37-45.62-30.34-56.73-30.82a50.04 50.04 0 00-4.95-.24c-13.06 0-25.56 4.93-35.61 8.9-6.94 2.73-12.93 5.09-17.06 5.09-4.64 0-10.67-2.4-17.65-5.16-9.33-3.7-19.9-7.9-31.1-7.9l-.79.01c-26.03.38-50.62 15.27-64.18 38.86z"></path>
            <path d="M212.1 0c-15.76.64-34.67 10.35-45.97 23.58-9.6 11.13-19 29.68-16.52 48.38a2.5 2.5 0 002.29 2.17c1.06.08 2.15.12 3.23.12 15.41 0 32.04-8.52 43.4-22.25 11.94-14.5 17.99-33.1 16.16-49.77A2.52 2.52 0 00212.1 0z"></path>
          </svg>
          <span class="ml-4 flex items-start flex-col leading-none">
            <span class="text-xs text-gray-400 mb-1">Download on the</span>
            <span class="title-font font-medium">App Store</span>
          </span>
        </button>
      </div>
    </div>
  </div>
</section>

{/* {7th sec} */}
<section class="text-gray-400 bg-gray-900 body-font mt-[-40px] "data-aos="fade-down"  data-aos-delay="300">
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div class="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
      <h1 class="title-font sm:text-4xl lg:text-5xl mb-4 font-bold text-white main">Find A Better <span className="text-[#33bbcf] ">Card Deal</span>
        <br class="hidden lg:inline-block"/>in Few <span className="text-[#33bbcf] ">Easy Steps</span>
      </h1>
      <p class="mb-10 leading-relaxed text-base ">Copper mug try-hard pitchfork pour-over freegan heirloom neutra air plant cold-pressed tacos poke beard tote bag. Heirloom echo park mlkshk tote bag selvage hot chicken authentic tumeric truffaut hexagon try-hard chambray.</p>
      <div class="flex justify-center">
        <button class="inline-flex text-white bg-blue-500 border-0 py-4 px-8 focus:outline-none hover:bg-indigo-600 rounded-[20px] text-lg btn">Get Started</button>
       
      </div>
    </div>
    <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
      <img class="object-cover object-center rounded" alt="hero" src={card} />
    </div>
  </div>
</section>

{/* {8th} */}

<section class="text-gray-400 bg-gray-900 body-font mt-[30px] " data-aos="fade-up"  data-aos-delay="300">
      <h1 className="text-center lg:text-6xl text-blue-500 font-bold border-1 w-150 rounded-lg mx-auto btn p-5">TESTINOMIAL</h1>
  
  <div class="container px-5 py-24 mx-auto flex flex-wrap">

    <h2 class="sm:text-3xl lg:text-5xl text-white font-bold title-font mb-2 md:w-2/5 main">What <span className="text-[#33bbcf] ">People</span> are <br />Saying <span className="text-[#33bbcf] ">About Us</span></h2>
    <div class="md:w-3/5 md:pl-6">
      <p class="leading-relaxed text-white mt-6">Taxidermy bushwick celiac master cleanse microdosing seitan. Fashion axe four dollar toast truffaut, direct trade kombucha brunch williamsburg keffiyeh gastropub tousled squid meh taiyaki drinking vinegar tacos.</p>
      <div class="flex md:mt-4 mt-6">
      
        <a class="text-[#33bbcf] inline-flex items-center text-xl ">Learn More
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a>
      </div>
    </div>
  </div>
</section>

{/* {9th} */}

<section class="text-gray-400 bg-gray-900 body-font mb-4"data-aos="fade-up"  data-aos-delay="300">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-wrap -m-4">
      <div class="lg:w-1/3 lg:mb-0 mb-6 p-4 btn ">
        <div class="h-full text-center">
          <img alt="testimonial" class="w-20 h-20 mb-8 object-cover object-center rounded-full inline-block border-2 border-gray-800 bg-gray-800 bg-opacity-10" src={people1} />
          <p class="leading-relaxed">Edison bulb retro cloud bread echo park, helvetica stumptown taiyaki taxidermy 90's cronut +1 kinfolk. Single-origin coffee ennui shaman taiyaki vape DIY tote bag drinking vinegar cronut adaptogen squid fanny pack vaporware.</p>
          <span class="inline-block h-1 w-10 rounded bg-indigo-500 mt-6 mb-4"></span>
          <h2 class="text-white font-medium title-font tracking-wider text-sm">HOLDEN CAULFIELD</h2>
          <p class="text-gray-500">Senior Product Designer</p>
        </div>
      </div>
      <div class="lg:w-1/3 lg:mb-0 mb-6 p-4 btn ">
        <div class="h-full text-center">
          <img alt="testimonial" class="w-20 h-20 mb-8 object-cover object-center rounded-full inline-block border-2 border-gray-800 bg-gray-800 bg-opacity-10" src={people2} />
          <p class="leading-relaxed">Edison bulb retro cloud bread echo park, helvetica stumptown taiyaki taxidermy 90's cronut +1 kinfolk. Single-origin coffee ennui shaman taiyaki vape DIY tote bag drinking vinegar cronut adaptogen squid fanny pack vaporware.</p>
          <span class="inline-block h-1 w-10 rounded bg-indigo-500 mt-6 mb-4"></span>
          <h2 class="text-white font-medium title-font tracking-wider text-sm">ALPER KAMU</h2>
          <p class="text-gray-500">UI Develeoper</p>
        </div>
      </div>
      <div class="lg:w-1/3 lg:mb-0 p-4 btn">
        <div class="h-full text-center">
          <img alt="testimonial" class="w-20 h-20 mb-8 object-cover object-center rounded-full inline-block border-2 border-gray-800 bg-gray-800 bg-opacity-10" src={people3} />
          <p class="leading-relaxed">Edison bulb retro cloud bread echo park, helvetica stumptown taiyaki taxidermy 90's cronut +1 kinfolk. Single-origin coffee ennui shaman taiyaki vape DIY tote bag drinking vinegar cronut adaptogen squid fanny pack vaporware.</p>
          <span class="inline-block h-1 w-10 rounded bg-indigo-500 mt-6 mb-4"></span>
          <h2 class="text-white font-medium title-font tracking-wider text-sm">HENRY LETHAM</h2>
          <p class="text-gray-500">CTO</p>
        </div>
      </div>
    </div>
  </div>
</section>

<footer class="text-slate-300 bg-slate-900 body-font" data-aos="fade-up"  data-aos-delay="300">
  <div class="container px-5 py-20 mx-auto flex md:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">

    {/* Bank Brand */}
    <div class="w-72 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left">
      <a class="flex title-font font-bold items-center md:justify-start justify-center text-white text-5xl">
        <span className="text-blue-500">B</span>ank<span className="text-blue-500">.</span>
    
          
        
    
      </a>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">
        Secure, reliable, and innovative banking solutions tailored for your financial growth.
      </p>
    </div>

    {/* Footer Links */}
    <div class="flex-grow flex flex-wrap md:pl-20 mt-10 md:mt-0 text-center md:text-left">

      {/* Banking */}
      <div class="lg:w-1/4 md:w-1/2 w-full px-4">
        <h2 class="title-font font-semibold text-blue-600 tracking-widest text-sm mb-4 ">
          BANKING
        </h2>
        <nav class="list-none space-y-2">
          <li><a class="hover:text-white cursor-pointer">Accounts</a></li>
          <li><a class="hover:text-white cursor-pointer">Cards</a></li>
          <li><a class="hover:text-white cursor-pointer">Loans</a></li>
          <li><a class="hover:text-white cursor-pointer">Digital Banking</a></li>
        </nav>
      </div>

      {/* Services */}
      <div class="lg:w-1/4 md:w-1/2 w-full px-4">
        <h2 class="title-font font-semibold text-blue-600 tracking-widest text-sm mb-4">
          SERVICES
        </h2>
        <nav class="list-none space-y-2">
          <li><a class="hover:text-white cursor-pointer">Investment Plans</a></li>
          <li><a class="hover:text-white cursor-pointer">Savings</a></li>
          <li><a class="hover:text-white cursor-pointer">Insurance</a></li>
          <li><a class="hover:text-white cursor-pointer">Corporate Banking</a></li>
        </nav>
      </div>

      {/* Support */}
      <div class="lg:w-1/4 md:w-1/2 w-full px-4">
        <h2 class="title-font font-semibold text-blue-600 tracking-widest text-sm mb-4">
          SUPPORT
        </h2>
        <nav class="list-none space-y-2">
          <li><a class="hover:text-white cursor-pointer">Help Center</a></li>
          <li><a class="hover:text-white cursor-pointer">Contact Us</a></li>
          <li><a class="hover:text-white cursor-pointer">Security Tips</a></li>
          <li><a class="hover:text-white cursor-pointer">Report Fraud</a></li>
        </nav>
      </div>

      {/* Legal */}
      <div class="lg:w-1/4 md:w-1/2 w-full px-4">
        <h2 class="title-font font-semibold text-blue-600 tracking-widest text-sm mb-4">
          LEGAL
        </h2>
        <nav class="list-none space-y-2">
          <li><a class="hover:text-white cursor-pointer">Privacy Policy</a></li>
          <li><a class="hover:text-white cursor-pointer">Terms & Conditions</a></li>
          <li><a class="hover:text-white cursor-pointer">Compliance</a></li>
          <li><a class="hover:text-white cursor-pointer">Regulatory Info</a></li>
        </nav>
      </div>

    </div>
  </div>

  {/* Bottom Bar */}
  <div class="bg-slate-800 border-t border-slate-700">
    <div class="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row items-center">
      <p class="text-slate-400 text-sm text-center sm:text-left">
        © 2025 SecureBank. All rights reserved.
      </p>

      {/* Social Icons */}
      <span class="inline-flex sm:ml-auto sm:mt-0 mt-3 justify-center space-x-4">
        <a class="hover:text-white cursor-pointer">Facebook</a>
        <a class="hover:text-white cursor-pointer">LinkedIn</a>
        <a class="hover:text-white cursor-pointer">Twitter</a>
      </span>
    </div>
  </div>
</footer>

    </div>

  
    

    
  );
}
