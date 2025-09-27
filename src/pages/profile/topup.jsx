import { usePrivy, useLoginWithEmail, useLoginWithTelegram, useLoginWithOAuth } from '@privy-io/react-auth';
import { useState, useEffect, useCallback, use, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import axios from "axios";

import { toast } from 'sonner';

import { CopyBox,DecimalBox,SelectBox,DropBox,ModalBox } from '../../components/ui';
import { string,math } from '../../utils';

import { ButtonGray, ButtonMain, InputBox } from '../ui'

export default function TopUp({type='default' }) {

    const [openUsd, setOpenUsd] = useState(false);
    const [openCrypto, setOpenCrypto] = useState(false);
    const [openSuccess, setOpenSuccess] = useState(false);

    const [searchParams] = useSearchParams();
    const [urlParams, setUrlParams] = useState({
        user_id: null,
        status: null,
        invoice_id: null
    });

    // 解析URL参数
    useEffect(() => {
        const params = {
            user_id: searchParams.get('user_id'),
            status: searchParams.get('status'),
            invoice_id: searchParams.get('invoice_id')
        };
        
        // 只有当参数存在时才保存
        if (params.user_id || params.status || params.invoice_id) {
            setUrlParams(params);
            setOpenSuccess(true);
            
        }
    }, [searchParams]);

    
    return (
        <div className="w-full bg-black/70 rounded-[16px] p-6 md:p-6 relative border-1 border-[#E9BD73]/10">
            {/* 背景图片 */}
            <div className='overflow-hidden absolute z-0 inset-0 pointer-events-none h-full w-full'>
                <div 
                    className="absolute right-4 top-1/2 transform -translate-y-1/3 rotate-[20deg] pointer-events-none"
                    style={{
                        backgroundImage: "url('/images/gold-large.svg')",
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: type === 'default' ? 'top right' : 'center center',
                        width: '200px',
                        height: '200px'
                    }}
                ></div>
            </div>
            
            <div className='relative z-1 flex flex-col gap-4 md:flex-row justify-between items-start md:items-center '>
                <div className='flex gap-2 text-white items-start relative z-10'>
                    <img src='/images/icon/gold.svg' className='w-7 md:w-9 mr-1 md:mr-2' /> 
                    <div className='flex flex-col gap-1 md:gap-2'>
                        <DecimalBox textClass='font-extrabold text-[24px] md:text-[30px] leading-[1]' value={87234} />
                        <span className='text-[12px] md:text-[14px]'>Gold Ingots Amount</span>
                    </div>
                </div>
                {
                    type === 'default' ? (
                        <DropBox
                            position="right"
                            title={
                                <ButtonGray>Top-up</ButtonGray>
                            }>
                            <div className='w-36 p-5 border-1 border-[#E9BD73]/20 rounded-[12px] bg-black/70 flex flex-col gap-4 text-white font-semibold text-[14px]'>
                                <div className='cursor-pointer hover:text-[#E9BD73]' onClick={() => setOpenUsd(true)}>$USD Top-up</div>
                                <div className='cursor-pointer hover:text-[#E9BD73]' onClick={() => setOpenCrypto(true)}>Crypto Top-up</div>
                            </div>
                        </DropBox>
                    ):(
                        <div className='flex gap-4 text-white font-semibold text-[14px]'>
                            <ButtonMain onClick={() => setOpenUsd(true)}>$USD Top-up</ButtonMain>
                            <ButtonMain onClick={() => setOpenCrypto(true)}>Crypto Top-up</ButtonMain>
                        </div>
                        
                    )
                }
                
            </div>

            <TopupUSD openUsd={openUsd} setOpenUsd={setOpenUsd} />
            <TopupCrypto openCrypto={openCrypto} setOpenCrypto={setOpenCrypto} />
            <TopupSuccess openSuccess={openSuccess} setOpenSuccess={setOpenSuccess} />
            
        </div>
    );
}



function TopupUSD({ openUsd, setOpenUsd }) {

    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    

    const handleTopup = async () => {
        
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            toast.error("Please enter a valid top-up amount");
            return;
        }
        setLoading(true);
        
        try {
            // send amount to backend
            const customRedirect = "http://localhost:5173/account";
            const res = await axios.post(`http://localhost:30011/api/xsolla/payment/token`, { amount, customRedirect });
            if (!res.data.status || !res.data.data?.token) {
                toast.error("Failed to get token");
                return;
            }
            const token = res.data.data.token;
            
            // If user region mismatches, page may not open
            const sandboxUrl = `https://sandbox-secure.xsolla.com/paystation4/?token=${token}`;
            window.location.href = sandboxUrl;
        } catch {
            toast.error("Top-up failed");
        } finally {
            setLoading(false);
        }
    };

    const isButtonDisabled = useMemo(() => {
        if(!amount || math.lte(amount, 0)) return true;
        return false;

    }, [amount]);



    return (
        <ModalBox isOpen={openUsd} setIsOpen={setOpenUsd} bodyClass={"max-w-[600px]"}>
            <div className="p-4 md:p-10">
                <h2 className="text-[36px] font-extrabold">$USD Top-up</h2>
                <div className="flex flex-col gap-2 mt-8">
                    <label className='text-[16px]'>You Pay</label>
                    <InputBox className="text-[40px] font-bold h-20" addonBefore={<span className='text-[24px] text-[#E9BD73] font-bold'>$</span>}
                         onChange={setAmount} disabled={loading} value={amount} placeholder="0" />
                </div>
                <div className='flex items-center gap-2 text-[16px] text-gray-400 mt-4'>
                    <span>$1 USD</span>
                    <span className=''>→</span>
                    <span>1 Gold Ingots</span>
                </div>
                <div className='flex items-center gap-2 mt-4'>
                    <span className='text-[18px] text-white mt-2'>You Receive</span>
                    <span className='text-[18px] text-[#E9BD73] mt-2 font-extrabold'>{amount||"0"} Gold Ingots</span>
                </div>
                <div className="flex flex-col gap-2 mt-20">
                    <ButtonMain className={`py-5`} disabled={isButtonDisabled} loading={loading} onClick={() => handleTopup()}>
                        Select payment method
                    </ButtonMain>
                </div>
            </div>
        </ModalBox>
    )
}


const wallets = [
    { chainName: 'ETH', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
    { chainName: 'SOL', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
    { chainName: 'BSC', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
    { chainName: 'Bitcoin', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
    { chainName: 'BASE', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
]

function TopupCrypto({ openCrypto, setOpenCrypto }) {

    const [chainName, setChainName] = useState('');
    
    useEffect(() => {
        if (openCrypto) {
            setChainName('');
        }
    }, [openCrypto])

    const chainNameValue = useMemo(() => {
        if(!chainName) return "";
        return "0x9e725Cf7265D12fd5f59499AFf1258CA92CAc74d"
    },[chainName])

    return (
        <ModalBox isOpen={openCrypto} setIsOpen={setOpenCrypto} bodyClass={"max-w-[600px]"}>
            <div className="p-4 md:p-10">
                <h2 className="text-[36px] font-extrabold">Crypto Top-up</h2>
                <div className='flex items-center rounded-[12px] bg-[#E9BD73]/10 p-4 mt-6 flex gap-2'>
                    <img src='/images/icon/quest.svg' className='w-7 md:w-9 mr-1 md:mr-2' />
                    <div className='text-[16px] text-[#E9BD73]'>
                        <ul>
                            <li>1. Select Network</li>
                            <li>2. Transfer to the recipient address</li>
                            <li>3. Check your Gold Ingots in the game</li>
                        </ul>
                    </div>
                </div>

               <div className='flex items-center gap-2 text-[16px] mt-4'>
                    <span>Exchange Rate： $1 USD</span>
                    <span className=''>→</span>
                    <span>1 Gold Ingots</span>
                </div>

                <div className="flex flex-col gap-2 mt-6">
                    <label className='text-[16px]'>Network</label>
                    <SelectBox outClass="bg-[#222222] focus:outline-none focus:ring-1 focus:ring-[#E9BD73] rounded-[12px]" className="h-16 px-5"
                        value={chainName}
                        placeholder="Select Region"
                        onChange={(value) => setChainName(value)}>
                        {
                            wallets.map((item, index) => (
                                <SelectBox.Option value={item.chainName} key={index}>
                                    <div className='mt-3 border-b border-b-gray-800 pb-3 cursor-pointer group'>
                                        <div className='flex items-center gap-3 w-full'>
                                            <div className='w-8 h-8 rounded-full bg-[#222222] flex items-center justify-center'>
                                                <img src={`/images/wallet/${item.chainName}.png`} className='w-[28px] h-[28px]' />
                                            </div>
                                            <div>
                                                <div className='text-[14px] font-extrabold group-hover:text-[#E9BD73]'>{item.chainName}</div>
                                            </div>
                                        </div>
                                    </div>
                                </SelectBox.Option> 
                                
                            ))
                        }
                    </SelectBox>
                </div>

                <div className="flex flex-col gap-2 mt-6">
                    <div className='flex justify-between'>
                        <label className='text-[16px]'>Address</label>
                    </div>
                    <textarea value={chainNameValue} className='bg-[#222222] focus:outline-none focus:ring-1 focus:ring-[#E9BD73] 
                        rounded-[12px] h-14 p-5 h-30 border border-[#E9BD73]/10'>
                    </textarea>
                </div>
                
                <div className="flex flex-col gap-2 mt-10">
                    <CopyBox text={chainNameValue} customChildren block>
                        <ButtonMain className={`w-50`} disabled={!chainName}>
                            Copy Address
                        </ButtonMain>
                    </CopyBox>
                </div>
            </div>
        </ModalBox>
    )
}


export function TopupSuccess({ openSuccess, setOpenSuccess, amount=1 }) {
    return (
        <ModalBox isOpen={openSuccess} setIsOpen={setOpenSuccess} bodyClass={"max-w-[600px]"}>
            <div className="p-4 md:p-10 text-center">
                <div className='flex justify-center'><img src='/images/icon/done.svg' /></div>
                <h2 className="text-[36px] font-extrabold text-[#E9BD73]">Congrats! </h2>
                
                <div className='mt-4 text-[18px] text-white'>
                    You just Top-up "<span className='text-[18px] text-[#E9BD73] font-extrabold'>{amount||"0"} Gold Ingots</span>" 
                    <div>See you in the Game!</div>
                </div>
                <div className="flex items-center flex-col gap-2 mt-4">
                    <ButtonMain className="w-50" onClick={() => {
                        setOpenSuccess(false);
                        window.location.href = "/account";
                    }}>
                        Ok, got it!
                    </ButtonMain>
                </div>
            </div>
        </ModalBox>
    )
}