import { usePrivy, useLoginWithEmail, useLoginWithTelegram, useLoginWithOAuth } from '@privy-io/react-auth';
import { useState, useEffect, useCallback, use, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

import { toast } from 'sonner';

import { CopyBox,DecimalBox,SelectBox,DropBox } from '../../components/ui';
import { string } from '../../utils';


import { ButtonGray, ButtonMain, InputBox, HiddenBox } from '../ui'
import { ProfileIcon } from '../icon'

// 
const AccountPage = () => {
    const { ready, authenticated, user } = usePrivy();
    
    

    useEffect(() => {
        if (authenticated && user && ready) {
            // 当用户认证成功时，设置自定义元数据

        }
        console.log('authenticated', authenticated, user, ready);
    }, [authenticated, user, ready]);


    return (
        <div className="relative">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/large/01.jpg')" }}>
                <div className="absolute inset-0 bg-black/90"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 via-yellow-900/20 to-yellow-800/90"></div>
            </div>

            <div className="min-h-screen m-auto max-w-[800px] w-full pt-30 relative z-10 px-3 py-6">
                {
                    authenticated?
                    <BindAddress />
                    : <UnLogin />
                }
            </div>
        </div>
    );
};


function BindAddress({}){

    const [address,setAddress] = useState('0x9e725Cf7265D12fd5f59499AFf1258CA92CAc74d');

    return (
        <div className="w-full bg-black/70 rounded-[16px] p-6 md:p-6 relative border-1 border-[#E9BD73]/10">
                    
            <div className='flex flex-col gap-1 md:gap-2'>
                <span className='text-[24px] md:text-[30px] text-white leading-[1] font-extrabold'>$BTC Hash Rate Calculator </span>
                <span className='text-[14px] text-gray-400'>Your NFT’s hash rate will be automatically converted into BTC and transferred to the BTC address below.</span>
            </div>

            <div className='flex flex-col md:flex-row gap-2 text-white items-start md:items-center justify-between relative z-10 mt-8'>
                <div className='flex gap-2 text-white items-start'>
                    <img src='/images/icon/fastth.svg' className='w-7 md:w-9 mr-1 md:mr-2' /> 
                    <div className='flex flex-col gap-1 md:gap-2'>
                        <div className='flex items-end gap-[2px]'>
                            <DecimalBox block textClass='font-extrabold text-[24px] md:text-[30px] leading-[1]' value={234234} />
                            <span className='text-[14px] md:text-[16px] font-semibold'>TH</span>
                        </div>
                        <span className='text-[12px] md:text-[14px]'>Available $BTC Hash Rate</span>
                    </div>
                </div>
                <div className='flex items-center gap-2 text-[14px] md:text-[16px] mt-4'>
                    <div>Exchange Rate：</div>
                    <div className='flex items-center gap-1 text-[#E9BD73]'>
                        <DecimalBox block  value={1800000} />
                        <span>TH</span>
                        <span className=''>→</span>
                        <span>1 BTC</span>
                    </div>
                    
                </div>
            </div>

            <div className='border-b border-[#E9BD73]/20 border-dashed my-8'></div>

            <div className='flex items-center rounded-[12px] bg-[#E9BD73]/10 p-4 mt-8 flex gap-2'>
                <img src='/images/icon/quest.svg' className='w-6 md:w-6 mr-1 md:mr-2' />
                <div className='text-[16px] text-[#E9BD73]'>
                    The default address is your account’s BTC address.
                </div>
            </div>

            <div className="flex flex-col gap-2 mt-8">
                <label className='text-[16px] text-white'>Bitcoin Address</label>
                <InputBox
                    type="text"
                    className="text-[22px] h-20"
                    placeholder="Enter your BTC address"
                    value={address}
                    onChange={value => setAddress(value)}
                />
            </div>

            <div className="flex flex-col gap-2 mt-8">
                <ButtonMain className={`py-3 md:py-5`} disabled={false} onClick={() => {}}>
                    Bind BTC Address 
                </ButtonMain>
            </div>
            
        </div>
    )
}

function UnLogin(){
    return (
        <div className="w-full bg-black/70 rounded-[16px] px-6 py-6 md:py-15 relative border-1 border-[#E9BD73]/10">
                    
            <div className='flex flex-col gap-2 text-white items-start md:items-center justify-start md:justify-between relative'>
                <span className='text-[24px] md:text-[36px] text-[#E9BD73] leading-[1] font-extrabold'>$BTC Hash Rate Calculator </span>
                <div className='flex flex-col md:flex-row items-start md:items-center gap-2 text-[16px] md:text-[20px] mt-4'>
                    <div>Exchange Rate：</div>
                    <div className='flex items-center gap-1 text-[#E9BD73]'>
                        <DecimalBox block  value={1800000} />
                        <span>TH</span>
                        <span className=''>→</span>
                        <span>1 BTC</span>
                    </div>
                    
                </div>
            </div>

            <div className='border-b border-[#E9BD73]/20 border-dashed my-8'></div>
      

            <div className='flex flex-col gap-6 items-center justify-center'>
                <ProfileIcon className="text-[#E9BD73] h-10 md:h-15 hover:text-[#E9BD73] transition-colors" />
                <div className='text-[16px] md:text-[20px] text-white max-w-[380px] text-center'>Log in to view the available $BTC Hash Rate and redeem BTC</div>
                <Link to="/login" className="flex justify-center gap-6">
                    <ButtonMain className={`py-3 md:py-5 w-50 md:w-80`} disabled={false}>Login/ Sign Up</ButtonMain>
                </Link>
            </div>

            
        </div>
    )
}


export default AccountPage;





