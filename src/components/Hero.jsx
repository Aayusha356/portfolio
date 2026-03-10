
import instagram from '../assets/instagram.png'
import github from '../assets/Github.webp'
import tiktok from '../assets/tiktok.png'
import ResumeCV from '../assets/ResumeCV.pdf'
import { Download, Mail } from 'lucide-react';
import aayusha from '../assets/aayusha.png'



const Hero = ({darkMode}) => {
    const socialIcons = [
        { icon: instagram, alt: 'Instagram', href: 'https://www.instagram.com/aayusha_bhattrai/', scale: 'scale-[1.75]' },
        { icon: tiktok, alt: 'TikTok', href: 'https://www.tiktok.com/@aayusha.bhattarai20', scale: 'scale-[1.45]' },
        { icon: github, alt: 'GitHub', href: 'https://github.com/Aayusha356?tab=repositories', scale: 'scale-100' },
    ];

    const darkTheme = {
        textPrimary: 'text-white',
        textSecondary: 'text-gray-300',
        buttonSecondary: `text-white border-2 border-orange-500 hover:bg-orange-600`,
        decorativeCircle: 'bg-orange-500 opacity-10',
    };

    const lightTheme = {
        textPrimary: 'text-gray-900',
        textSecondary: 'text-gray-700',
        buttonSecondary: `text-gray-800 border-2 border-orange-500 hover:bg-orange-500 hover:text-white`,
        decorativeCircle: 'bg-orange-400 opacity-20',
      };

const theme = darkMode ? darkTheme : lightTheme;

    return (
  <div className="relative overflow-hidden min-h-screen flex flex-col">
    <section
      id="home"
      data-aos="fade-up"
      data-aos-delay="250"
      className="body-font z-10"
    >
      <div className="container mx-auto max-w-7xl flex px-4 sm:px-8 lg:px-10 py-12 lg:py-16 flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 lg:mt-14 mt-14">
        <div className="lg:w-[52%] w-full flex flex-col items-center lg:items-start text-center lg:text-left mb-8 lg:mb-0">
          <div className='flex justify-center lg:justify-start gap-4 sm:gap-5 mb-6 sm:mb-7 w-full'>
            {socialIcons.map((social, index) => (
                <a 
                key={index}
                href={social.href}
                target='_blank'
                rel='noopener noreferrer'
                data-aos-delay={`${400 + index * 100}`}
                className='w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full hover:scale-110 transition-transform duration-300 flex-shrink-0'>
                 <img
                 src={social.icon}
                 alt={social.alt}
                 className={`w-full h-full object-contain ${social.scale} ${darkMode ? '' : 'filter brightness-75'}`} />
                </a>
            ))}

          </div>
          <h1 className={`title-font text-3xl sm:text-4xl lg:text-5xl mb-4 font-bold ${theme.textPrimary}`}
          data-aos= 'fade-up'
          data-aos-delay = '500'>
            
            Hi, I'm Aayusha Bhattarai
          </h1>
          <p className={`mb-6 sm:mb-8 leading-relaxed max-w-md sm:max-w-lg lg:max-w-xl ${theme.textSecondary}`}
          data-aos= 'fade-up'
          data-aos-delay= '600'>
            Computer Engineering student with a focus on Full-Stack development. Experienced in building robust web applications with an interest in data pipelines. I combine technical proficiency in JS, Python, and SQL with strong leadership skills.
          </p>
          {/* Buttons */}
            <div className='w-full pt-4 sm:pt-6'>
                <div className='flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4'
                data-aos='fade-up'
                data-aos-delay='700'
                >
                    <a href={ResumeCV} download className='w-full sm:w-auto'>
                        <button className='w-full sm:w-auto inline-flex items-center justify-center text-white bg-linear-to-r from-orange-500 to-amber-500 border-0 py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgb(255,165,0,0.7)] rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform'>
                            <Download className="w-5 h-5 mr-2" />
                                  Download CV
                        </button>
                    </a>
                    <a href="#contact" className='w-full sm:w-auto'>
                        <button className={`w-full sm:w-auto inline-flex items-center ${theme.buttonSecondary} justify-center  border-0 py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgb(255,165,0,0.7)] rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform`}>
                            <Mail className='w-4 h-4 sm:w-5 sm:h-5 mr-2'/>
                            Contact Me
                        </button>
                    </a>
                </div>
            </div>
         </div>
         {/* Image */}
         <div 
         className='lg:w-[52%] w-full max-w-xl sm:max-w-2xl lg:max-w-3xl mt-2 lg:mt-0 flex justify-center lg:justify-end'
         data-aos='fade-left'
         data-aos-delay='400'>
           <div className='relative w-full sm:w-full lg:w-full'>
           <div className='relative'>
             <img src={aayusha}
              alt="Aayusha Image"
             loading='eager'
             decoding='async'
             className='w-full h-auto object-contain' />
           </div>
           

           </div>

         </div>
      </div>
    </section>
  </div>
);
}

export default Hero