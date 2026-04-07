import { React }from 'react'
import HeroKeyLogo from '../assets/hero-key-logo.webp'
import HeroKeyBackground from '../assets/hero-key-background.webp'
import LogoVIIcon from '../assets/logo-vi.svg'
import PlayButtonIcon from '../assets/play-button.svg'
import LogoCutted from '../assets/logo-cutted.svg'
import { useGSAP } from "@gsap/react";
import gsap  from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)


const Layouts = () => {
    
    useGSAP(() => {
        const tl = gsap.timeline({
            ease:"power2.out",
            scrollTrigger:{
                scrub:1
            }
        });
        
        gsap.from("#logo-mask",{duration:1.5,background:"black"})
        gsap.from("#hero-key",{duration:1,scale:2,opacity:0,})
        
        tl
        .to("#hero-key",{duration:1,scale:1})
        .to("#hero-key-logo", { opacity: 0 }, "<")
        .to("#hero-footer", { opacity: 0 }, "<")
        .to("#hero-play-button", { opacity: 0 }, "<")
        .to(
      "#logo-mask",
      {
        maskSize: "clamp(20vh, 20%, 30vh)",

      },
      0.15
    )
    .to(
      "#hero-key",
      {
        opacity: 0,
        duration: 0.2,
      },
      0.4
    )
    })


    return (
        <div id='logo-mask' className='fixed top-0 w-full h-screen'>
            <section>
                <div id='hero-key' className='picture h-screen w-full scale-115 block overflow-hidden fixed'>
                    <img id='hero-key-logo'
                     src={HeroKeyLogo}
                     className='absolute w-full h-full object-cover'
                      />
                    <img id='hero-key-background'
                     src={HeroKeyBackground}
                     className=' w-full h-full object-cover'
                      />
                </div>
            </section>

        <div className='fixed flex flex-col items-center justify-between h-screen py-10 px-20 w-full max-sm:p-5'>
        <div className='header flex justify-between w-full'>
            <img src={LogoVIIcon} className='invert size-8 cursor-pointer'/>
            <span>menu</span>
        </div>
        <button className='absolute inset-0 m-auto cursor-pointer inline-block'>
            <img id='hero-play-button' src={PlayButtonIcon} alt='Play Button' className='invert m-auto mt-10 rounded-full hover:scale-110 transition-transform duration-400'/>
        </button>
        <footer id='hero-footer' className='absolute bottom-8 m-auto'>
            <img src={LogoCutted} alt='GTA VI' className='invert w-38 drop-shadow-[0_0_2px_rgba(255,255,255,.5),0_0_10px_#000] '/>
            <span className='absolute uppercase tracking-[6px] whitespace-nowrap text-center top-9 font-semibold text-shadow-[0_0_2px_rgba(255,255,255,.5),0_0_10px_#000] left-1/2 -translate-x-1/2 text-lg'>GTA VI trailer </span>
        </footer>
        </div>
        </div>
    )
}


export default Layouts