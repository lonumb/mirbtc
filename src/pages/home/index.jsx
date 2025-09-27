import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'
import { validate } from '@/utils'

import { AnimatedSection } from '../animation'

const Home = () => {

    const [deviceType, setDeviceType] = useState('desktop');
    const [deviceOs,setDeviceOs] = useState('iphone')

    useEffect(() => {
        function handleResize(){
            setDeviceType(window.innerWidth <= 640 ? 'mobile':'desktop')
            setDeviceOs(validate.detectMobileOS())
        }
        window.addEventListener('resize', handleResize);
        // 初始化检测
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    return (
        <div className="min-h-screen relative overflow-hidden bg-black">

            <HeroSection deviceType={deviceType} deviceOs={deviceOs} />
            <div className="border-1 border-[#302B22]"></div>

            <section className="relative flex flex-col-reverse">
                <div className='hidden md:block'><img src="/images/large/02.jpg" className="w-full" /></div>
                <div className='block md:hidden'><img src="/images/small/02.jpg" className="w-full" /></div>
                <div className="md:absolute top-0 left-0 md:w-1/2 h-full text-white flex items-center justify-center px-5 pt-20">
                    <div className="md:w-4/6">
                        <AnimatedSection className="text-[24px] md:text-[50px] font-extrabold uppercase leading-[1.2] mb-5">
                            Return to the Iconic Era of MMORPGs
                        </AnimatedSection>

                        <AnimatedSection className="flex flex-col gap-2 text-[16px] md:text-[20px] text-white-800 md:w-4/5">
                            <span>Step back into the early 2000s and relive the magic of the legendary Legend of Mir 2. We’re bringing back the golden age of MMORPGs — where worlds were vast, battles were intense, and every player left their mark.</span>
                            <span>But this is more than just nostalgia. This is the next evolution of play.</span>
                        </AnimatedSection>
                    </div>
                </div>
            </section>
            <div className="border-1 border-[#302B22]"></div>

            {/* Feature Section 2 - Bitcoin Mining */}
            <section className="relative">
                <div className='hidden md:block'><img src="/images/large/03.jpg" className="w-full" /></div>
                <div className='block md:hidden'><img src="/images/small/03.jpg" className="w-full" /></div>

                <div className="mt-[-120px] md:mt-0 md:absolute md:top-0 left-0 w-full md:h-full text-white px-5 pb-20">
                    <div className='md:w-full md:h-full flex flex-col items-center justify-end text-center'>
                        <div className="text-[24px] md:text-[50px] font-extrabold uppercase leading-[1.2] mb-5 flex flex-col">
                            <span>Play the First-Generation MMORPG. </span>
                            <span>Earn Real Bitcoin.</span>
                        </div>
                        <div className="text-white-800 text-[16px] flex flex-col gap-2">
                            <span>In our game, you don’t just fight monsters and level up.</span>
                            <span>You earn real Bitcoin hash rate as you play.</span>
                            <span>The more Bitcoin hash rate you earn, the more real BTC rewards you can claim.</span>
                            <span>Each unit of hash rate is directly tied to an actual BTC mining rig in the real world.</span>
                            <span>This is the true Play for Fun and Earn model — where time spent in-game translates to real-world value.</span>
                        </div>
                    </div>
                </div>
            </section>
            <div className="border-1 border-[#302B22]"></div>

            {/* Feature Section 3 - Blockchain Assets */}
            <section className="relative pt-[234px] md:pt-0">
                <div className='hidden md:block'><img src="/images/large/04.jpg" className="w-full" /></div>
                <div className='block md:hidden'><img src="/images/small/04.jpg" className="w-full" /></div>

                <div className="absolute top-20 md:top-0 left-0 w-full md:h-full text-white md:flex flex-col items-center justify-center px-5">
                    <div className="md:w-[600px] text-center">
                        <div className="text-[24px] md:text-[50px] font-extrabold uppercase leading-[1.2] mb-5 flex flex-col">
                            <span>Redefining the Value of Game Assets</span>
                        </div>
                        <div className="text-white-800 text-[16px] flex flex-col gap-2">
                            <span>Thanks to the power of blockchain, your game account = crypto wallet.</span>
                            <span>Your in-game progress and items have true ownership and transparency.</span>
                            <span>Every high-tier crafted equipment is automatically minted on the Base blockchain as a unique NFT. Each NFT’s tier determines its corresponding Bitcoin hash rate, giving real mining value to your achievements.</span>
                            <span>Through our official website, you’ll be able to exchange your earned hash rate and claim your BTC rewards.</span>
                        </div>
                    </div>
                </div>
            </section>
            <div className="border-1 border-[#302B22]"></div>

            <section className="relative flex flex-col-reverse">
                <div className='hidden md:block'><img src="/images/large/05.jpg" className="w-full" /></div>
                <div className='block md:hidden'><img src="/images/small/05.jpg" className="w-full" /></div>

                <div className="relative relative md:absolute top-20 md:top-0 right-0 md:w-1/2 md:h-full md:text-white md:flex items-center justify-center px-5">
                    <div className="md:w-4/5 text-white">
                        <div className="text-[24px] md:text-[50px] font-extrabold uppercase leading-[1.2] mb-5">A Fully On-Chain Economy</div>
                        <div className="text-white-800 text-[16px] flex flex-col gap-2">
                            <span>Everything in the game is tradable on-chain.</span>
                            <span>Your class, characters, weapons, and gear — all are real digital assets you control.</span>
                            <span>Buy, sell, or trade freely with other players on the blockchain-powered marketplace.</span>
                            <span>A true player-driven economy, where fun meets finance.</span>
                        </div>
                    </div>
                </div>
            </section>
            <div className="border-1 border-[#302B22]"></div>


            <section className="relative">
                <div className='hidden md:block'><img src="/images/large/06.jpg" className="w-full" /></div>
                <div className='block md:hidden'><img src="/images/small/06.jpg" className="w-full" /></div>

                <div className="absolute top-0 left-0 w-full h-full flex flex-col md:items-center px-5">
                    <div className="flex flex-col md:flex-row md:justify-center gap-10 max-w-[1160px] pt-[132px] md:pt-[224px] text-black text-center md:text-left">
                        <div className="text-[24px] md:text-[50px] font-extrabold uppercase leading-[1.2] max-w-[520px]">
                            <span>The Legendary MMORPG Reborn</span>
                        </div>
                        <div className="flex flex-col gap-2 max-w-[600px] text-[16px] md:text-[22px] font-extrabold">
                            <span>We’ve reimagined the Legend of Mir 2 experience with modern technology,</span>
                            <span>giving you both nostalgia and real rewards.</span>
                            <span>Are you ready to fight, craft, trade, and mine your way into a new era of MMORPG history?</span>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />

        </div>
    );
};

export default Home;


{/* Hero Section */ }
function HeroSection({deviceType,deviceOs}) {
    return (
        <section className="relative h-screen flex items-end justify-center bg-cover bg-center z-10 
            overflow-hidden bg-[url('/images/small/01.jpg')] md:bg-[url('/images/large/01.jpg')]">

            <div className="flex flex-col items-center pb-50 md:pb-10">
                <div className="text-center mb-8 hidden md:block">
                    <img src={`/images/large/first_text.svg`}/>
                </div>
                <div className="text-center mb-8 block md:hidden">
                    <img src={`/images/small/first_text.svg`}/>
                </div>
                <div className="flex flex-col items-center mb-14 w-full">
                    <div className="text-[16px] md:text-[20px] text-white mb-3 font-semibold">Download & Play now </div>
                    {
                        deviceType === "desktop" ?
                        <div className="flex items-center justify-center gap-3 text-[16px] font-bold">
                            <div className="flex items-center justify-center gap-1 bg-white rounded-full py-3 w-[180px]"><img src="/images/icon/bxl-windows.svg" />Windows</div>
                            <div className="flex items-center justify-center gap-1 bg-white rounded-full py-3 w-[180px]"><img src="/images/icon/bxl-android.svg" />Android APK</div>
                            <div className="flex items-center justify-center gap-1 bg-white rounded-full py-3 w-[180px]"><img src="/images/icon/bxl-apple.svg" />IOS Download</div>
                        </div>
                        : <div className="text-[16px] font-bold pa-3 w-full flex">
                            {
                                deviceOs === 'android' && <div className="flex items-center justify-center gap-1 bg-white rounded-full py-3 w-full"><img src="/images/icon/bxl-android.svg" />Android APK</div>
                            }
                            {
                                deviceOs === 'ios' && <div className="flex items-center justify-center gap-1 bg-white rounded-full py-3 w-full"><img src="/images/icon/bxl-apple.svg" />IOS Download</div>
                            }
                        </div>
                    }
                </div>
                
                <div className="border-2 border-white h-6 w-4 rounded-[8px] justify-center hidden md:flex">
                    <span className="border-1 border-white h-1 mt-1"></span>
                </div>
            </div>
        </section>
    )
}

function Footer(){
    return (
        <footer className="relative w-full py-3 px-12 2xl:px-24 
            bg-[url('/images/small/bottom_logo.svg')] 
            md:bg-[url('/images/large/bottom_logo.svg')] bg-no-repeat

            bg-[position:center_100px] 
            md:bg-[position:center_center] 
            // bg-center-center
            
            ">
            <div className="py-20 text-center">
                <div className="uppercase text-white font-extrabold text-[24px] md:text-[40px] mb-6">Follow us </div>
                <div className="flex items-center justify-center gap-8">
                    <div><img src="/images/icon/twitter.svg" className='h-10 md:h-11' /></div>
                    <div className="h-6 w-[2px] bg-white opacity-20"></div>
                    <div><img src="/images/icon/telegram-white.svg" className='h-10 md:h-11' /></div>
                </div>
            </div>
            <div className="border-1 border-[#302B22]"></div>
            <div className='flex flex-col md:flex-row justify-between items-center gap-3 py-20 md:py-12'>
                <div className='flex flex-col md:flex-row items-center gap-3'>
                    <div><img src="/images/logo.svg" className="opacity-40 md:mr-20" /></div>
                    <div className='flex gap-4 text-[16px] md:text-[18px] text-white opacity-80 uppercase items-center'>
                        <Link to="/">Term of Use</Link>
                        <Link to="/">Privite Policy </Link>
                    </div>
                </div>
                <div className='text-[16px] md:text-[18px] text-white opacity-40'>(C) BTCMIR2 2025 All Rights Reserved </div>
            </div>
        </footer>
    )
}