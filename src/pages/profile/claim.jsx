import { usePrivy, useLoginWithEmail, useLoginWithTelegram, useLoginWithOAuth } from '@privy-io/react-auth';
import { useState, useEffect, useCallback, use, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import axios from "axios";

import { toast } from 'sonner';

import { CopyBox,DecimalBox,SelectBox,DropBox,ModalBox } from '../../components/ui';
import { string,math } from '../../utils';

import { ButtonGray, ButtonMain, InputBox } from '../ui'


export default function ClaimTH({ }) {
    const [openClaim, setOpenClaim] = useState(false);
    const [openSuccess, setOpenSuccess] = useState(false);


    return (
        <div className="w-full bg-black/70 rounded-[16px] p-6 md:p-6 relative border-1 border-[#E9BD73]/10">            
            <div className='flex gap-2 text-white items-center justify-between relative z-10'>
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
                <ButtonGray onClick={_=>setOpenClaim(true)} className="flex-shrink-0">Claim Now</ButtonGray>
            </div>
            <div className='border-b border-[#E9BD73]/20 border-dashed my-8'></div>
            <div>
                <div className='text-[14px] text-gray-500'>NFTs (On-Chain Game Assets)</div>
                <div className='border-b border-gray-500/20 py-3 flex justify-between text-white items-center'>
                    <span>Snake Eye Ring</span>
                    <span className='font-semibold'>0.004T</span>
                </div>
                <div className='border-b border-gray-500/20 py-3 flex justify-between text-white items-center'>
                    <span>Amber Necklace</span>
                    <span className='font-semibold'>0.24T</span>
                </div>
                <div className='border-b border-gray-500/20 py-3 flex justify-between text-white items-center'>
                    <span>Talisman</span>
                    <span className='font-semibold'>1.4T</span>
                </div>
                <div className='border-b border-gray-500/20 py-3 flex justify-between text-white items-center'>
                    <span>Assassination Sword Technique</span>
                    <span className='font-semibold'>0.904T</span>
                </div>
                <div className='border-b border-gray-500/20 py-3 flex justify-between text-white items-center'>
                    <span>Pearl Ring</span>
                    <span className='font-semibold'>0.104T</span>
                </div>
            </div>
            <ClaimModal openClaim={openClaim} setOpenClaim={setOpenClaim} setOpenSuccess={setOpenSuccess} />
            <TopupSuccess openSuccess={openSuccess} setOpenSuccess={setOpenSuccess} />
        </div>
    );
}

function ClaimModal({ openClaim, setOpenClaim, setOpenSuccess }) {

    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    

    const handleWithdraw = async () => {
        
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            toast.error("Please enter a valid top-up amount");
            return;
        }
        setOpenSuccess(true)
    };

    const isButtonDisabled = useMemo(() => {
        if(!amount || math.lte(amount, 0)) return true;
        return false;

    }, [amount]);



    return (
        <ModalBox isOpen={openClaim} setIsOpen={setOpenClaim} bodyClass={"max-w-[600px]"}>
            <div className="p-4 md:p-10">
                <h2 className="text-[36px] font-extrabold">Withdraw</h2>
                <div className='flex items-center rounded-[12px] bg-[#E9BD73]/10 p-4 mt-6 flex gap-2'>
                    <img src='/images/icon/quest.svg' className='w-7 md:w-9 mr-1 md:mr-2' />
                    <div className='text-[16px] text-[#E9BD73]'>
                        <span>Withdraw to USDT and store it in your wallet.</span>
                    </div>
                </div>

                <div className="flex flex-col gap-2 mt-8">
                    <label className='text-[16px]'>Amount</label>
                    <InputBox className="text-[40px] font-bold h-20" addonBefore={
                        <div><img src='/images/icon/gold.svg' className='w-7 md:w-7' /></div>
                    }
                         onChange={setAmount} disabled={loading} value={amount} placeholder="0" />
                </div>
                
                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-2 text-[16px] text-gray-400 mt-4'>
                        <span>1 Gold Ingots</span>
                        <span className=''>→</span>
                        <span>$1 USD</span>
                    </div>
                    <div>
                        <DecimalBox block textClass='text-[16px] text-gray-400' value={234234234} addonBefore={<span className='mr-1 text-gray-400'>Max</span>} />
                    </div>
                </div>
                <div className='flex items-center gap-2 mt-4'>
                    <span className='text-[18px] text-white mt-2'>You Receive</span>
                    <span className='text-[18px] text-[#E9BD73] mt-2 font-extrabold'>{amount||"0"} USDT</span>
                </div>
                <div className="flex flex-col gap-2 mt-20">
                    <ButtonMain className={`py-5`} disabled={isButtonDisabled} loading={loading} onClick={() => handleWithdraw()}>
                        Confirm 
                    </ButtonMain>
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
                    You just Withdraw "<span className='text-[18px] text-[#E9BD73] font-extrabold'>{amount||"0"} USDT</span>
                    <div>into your Wallet !</div>
                </div>
                <div className="flex items-center flex-col gap-2 mt-4">
                    <ButtonMain className="w-50" onClick={() => {
                        setOpenSuccess(false);
                        window.location.href = "/account";
                    }}>
                        Go to My Account 
                    </ButtonMain>
                </div>
            </div>
        </ModalBox>
    )
}