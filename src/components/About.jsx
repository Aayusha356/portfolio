import React from 'react'
import aayusha from '../assets/aayusha.png'
import AOS from 'aos'
import 'aos/dist/aos.css'

const About = ({darkMode}) => {
  return (
    <section id="about" className={`min-h-screen overflow-hidden flex items-center justify-center px-4 sm:px-6 py-16 ${
        darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <figure
            data-aos='fade-up'
            data-aos-delay='300'
            className="flex flex-wrap justify-center lg:justify-start gap-4 relative
            order-2 lg:order-1">
                <div className="relative w-[22rem] sm:w-[27rem] lg:w-[40rem] flex items-center justify-center">
                    {/* Image  */}
                    <div className="absolute inset-0 flex items-center justify-center z-0"
                    data-aos='zoom-in'
                    data-aos-delay='600'>
                        <div className="w-[125%] aspect-square bg-linear-to-t from-[#f97316] via-[#fb923c] to-[#f59e0b] rotate-12 star-shape" />
                    </div>
                    <img 
                    src={aayusha} alt="About"
                    loading='lazy'
                    decoding='async'
                    className='relative z-10 w-full h-auto object-contain -translate-y-[8%]'
                    data-aos='zoom-in'
                    data-aos-delay='400' />
                    
                </div>
            </figure>
            <article
             data-aos='fade-left'
             data-aos-delay='300'
             className='text-center lg:text-left relative order-1 lg:order-2'>
             <header>
                 <h1 className='text-3xl sm:text-4xl lg:text-5xl
                 xl:text-6xl font-bold mb-4 sm:mb-6
                 text-transparent bg-linear-to-r from-orange-400
                 to-orange-600 bg-clip-text'
                 data-aos='fade-up'
                 data-aos-delay='400'>
                     About Me
                 </h1>
             </header>
             <p className={`text-sm sm:text-base lg:text-lg xl:text-xl mb-6 sm:mb-8 leading-relaxed bg-linear-to-r from-orange-900/10 to-orange-900/5 p-4 sm:p-6 rounded-xl sm:rounded-b-2xl backdrop-blur-sm
            ${darkMode ? 'text-gray-300' :'text-gray-700'}`}
            data-aos ='fade-up'
            data-aos-delay='500'>
                I'm a Computer Engineering student at Sagarmatha Engineering College (2022–2026), passionate about Full-Stack development and data engineering. I have hands-on experience as a Frontend Intern at Tech Manthan and have built projects ranging from IoT vending machines to data pipelines. I love building efficient, high-impact software and actively contribute to tech communities through events and workshops.
             </p>
             <div
             className='flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8 '>
                <div
                className='text-center'
                data-aos='zoom-in'
                data-aos-delay='600'>
                    <div className='text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-400'>
                        7+
                    </div>
                    <div className={`text-xs sm:text-sm lg:text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        Events & Workshops
                    </div>

                </div>

             
             
                <div
                className='text-center'
                data-aos='zoom-in'
                data-aos-delay='600'>
                    <div className='text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-400'>
                        1+
                    </div>
                    <div className={`text-xs sm:text-sm lg:text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        Years Experience
                    </div>

                </div>
                {/* project completed */}
             
             <div
             
                className='text-center'
                data-aos='zoom-in'
                data-aos-delay='600'>
                    <div className='text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-400'>
                        5+
                    </div>
                    <div className={`text-xs sm:text-sm lg:text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        Projects Completed
                    </div>

                </div>

             </div>
             <button className={`w-full sm:w-auto border-2 border-orange-500 inline-flex items-center justify-center py-3 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform
                text-gray-800 dark:text-white hover:bg-orange-500 hover:shadow-[0_0_40px_rgba(255,165,0,0.7)]`}>
                            Learn More
                        </button>
            </article>
        </div>
    </section>
  )
}

export default About
