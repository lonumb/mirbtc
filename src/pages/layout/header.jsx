import { Link, useLocation } from 'react-router-dom';
import { useState,useEffect  } from 'react'
import { usePrivy } from '@privy-io/react-auth';

import { MenuAction } from '../ui';

const AppHeader = () => {
    const location = useLocation();
    const { pathname } = location;
    const [openMenu,setOpenMenu] = useState(false)
    const navigationItems = [
        { key: '/', label: 'HOME', emoji: '🏠' },
        { key: '/hash-rate', label: '$BTC HASH RATE', emoji: '₿' },
        // { key: '/login', label: 'Login', emoji: '⚔️' },
        { key: '/topup', label: 'TOP-UP', emoji: '💎' },
    ];

    const [isScrolled, setIsScrolled] = useState(false);

    const changeModal = (event)=>{
        const target = event.target.closest('.closeMenuItem'); 
        if(target) {
            setOpenMenu(false)
        }
    }

    useEffect(() => {
        const handleScroll = () => {
            // 检测滚动位置，超过50px则添加效果
            if (window.scrollY > 1) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        // 添加滚动监听
        window.addEventListener('scroll', handleScroll);
        
        // 清除监听
        return () => {
        window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            <div className={`fixed top-0 left-0 right-0 z-50 z-101 ${isScrolled ? 'backdrop-blur-sm':''}`}>
                <div className="flex items-center justify-between px-6 md:px-12 2xl:px-24 md:py-4 py-6">
                    <div className="flex items-center">
                        <Link to="/" className="group flex items-center">
                            <img src="/images/logo.svg" alt="Logo" className="relative h-10 md:h-12 mr-4" />
                        </Link>
                    </div>

                    {/* menu */}
                    <div className='absolute left-1/2 transform -translate-x-1/2 space-x-8 hidden md:flex'>
                        {navigationItems.map((item) => {
                            const isActive = pathname === item.key;
                            return (
                                <div className='flex flex-col' key={item.key}>
                                    <Link key={item.key} to={item.key}>
                                        <span className={`text-lg font-bold ${isActive  ? 'text-[#E9BD73]'   : 'text-white hover:text-white' }`} >{item.label}</span>
                                    </Link>
                                    <MenuAction isActive={isActive}  />
                                </div>
                            );
                        })}
                    </div>

                    {/* login */}
                    <div className='hidden md:block'>
                        <div className='flex items-center justify-center gap-4'>
                            <div className='py-2 px-3'><img src="/images/icon/lang.svg" alt="lang" className="h-[24px]" /></div>
                            <LoginButton />
                        </div>
                    </div>
                    <MenuMobileNav setOpenMenu={setOpenMenu} openMenu={openMenu} />
                </div>
            </div>
            
            <MobileDialog pathname={pathname} changeModal={changeModal} lists={navigationItems} openMenu={openMenu}  />
            
        </>
        
    );
};

export default AppHeader;


export function MenuMobileNav({setOpenMenu,openMenu}){

    


    return (
        <div className='flex items-center justify-center md:hidden z-index-0'>
            
            <div className='z-index-100 cursor-pointer pa-2 mr-[-12px]'>
                <img className='h-10 ' src={`/images/icon/ic_${openMenu?"close":"open"}.svg`} onClick={()=>setOpenMenu(!openMenu)} />
            </div>
            
        </div>
        
    )
}

function MobileDialog({lists,changeModal,pathname,openMenu}){
    return (
        <div className='fixed left-0 top-0 w-full h-full bg-black z-100 transition-left duration-70 md:hidden pt-[90px]' style={{left: openMenu?'0%':'-110%'}}>
            <div className='border-b opacity-30'></div>
            <div className='px-6' onClick={changeModal}>
                <div className='py-5 px-5 text-center'>
                    {   
                        lists.map((mainItem, mainIndex) =>
                            <div className='closeMenuItem py-3' key={mainIndex}>
                                <Link to={mainItem.key} className={`text-[16px] uppercase`}>
                                    <span className={`font-bold ${mainItem.key === pathname ? 'text-[#E9BD73]' : ''}`}>{mainItem.label}</span>
                                </Link>
                            </div>
                        )
                    }
                </div>
                <div className='border-b opacity-30 mb-5'></div>
                <div className='py-2 px-3 flex gap-3 justify-center'>
                    <img src="/images/icon/lang.svg" alt="lang" className="h-[24px]" />
                    <span className='font-bold text-[16px]'>简体中文</span>
                </div>
                <div className='flex flex-col gap-4 mt-20'>
                    <LoginButton />
                </div>
            </div>
        </div>
    )
}




function LoginButton(){

    const { logout, ready, authenticated } = usePrivy();

    return !authenticated ?
        <div className="px-5 py-3 rounded-full text-center text-gray-900 shadow-md bg-[#E9BD73] cursor-pointer hover:opacity-90">
            <Link className='closeMenuItem block font-bold text-[14px] md:text-[16px]' to="/login" >LOGIN / SIGN UP</Link>
        </div>
        :
        <div className='flex items-center justify-center gap-4 cursor-pointer'>
            <Link to="/account">
                <div className='py-2 px-3 flex gap-3 justify-center cursor-pointer'>
                    <img src="/images/icon/profile.svg" alt="lang" className="h-[24px]" />
                    <span className='font-bold text-[16px]'>Lonumb</span>
                </div>
            </Link>
            {/* <div className='py-2 px-3 flex gap-3 justify-center cursor-pointer' onClick={() => logout()}>
                <span className='font-bold text-[16px]'>Log Out</span>
            </div> */}
        </div>
}


