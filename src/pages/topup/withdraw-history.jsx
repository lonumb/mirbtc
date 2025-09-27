import { usePrivy, useLoginWithEmail, useLoginWithTelegram, useLoginWithOAuth } from '@privy-io/react-auth';
import { useState, useEffect, useCallback, use, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import axios from "axios";

import { toast } from 'sonner';

import { CopyBox,DecimalBox,SelectBox,DropBox,ModalBox } from '../../components/ui';
import { string,math } from '../../utils';

import { ButtonGray, ButtonMain, InputBox, TabBox } from '../ui'

const lists = [
    {name: "Withdraw History", value: 1}
]

const withdraws = [
    { reduceAmount: '-320', addAmount:"+276" },
    { reduceAmount: '-2000', addAmount:"+1276" },
    { reduceAmount: '-1000', addAmount:"+2.89" },
    { reduceAmount: '-5000', addAmount:"+1576" },
    { reduceAmount: '-183', addAmount:"+476" },
]

export default function WithdrawHistory({ }) {
    const [openClaim, setOpenClaim] = useState(false);
    const [openSuccess, setOpenSuccess] = useState(false);

    const [choose, setChoose] = useState(1);

    return (
        <div className="w-full bg-black/70 rounded-[16px] p-6 md:p-6 relative border-1 border-[#E9BD73]/10">            
            
            <div className='flex gap-2 text-white items-center justify-between relative z-10'>
                <div className='font-bold text-[24px] md:text-[30px] leading-[37px]'>Withdraw</div>
                <ButtonGray onClick={_=>setOpenClaim(true)} className="flex-shrink-0">Withdraw Into USDT</ButtonGray>
            </div>

            <div className='border-b border-[#E9BD73]/20 border-dashed my-8'></div>
            <div>
                <TabBox lists={lists} value={choose} onChange={setChoose} />
                <div className="mt-4">
                    <div className='bg-[#ffffff]/4 grid grid-cols-12 p-3 text-gray-400 text-[14px]'>
                        <div className='col-span-4'>Gold Ingots</div>
                        <div className='col-span-4'>Time</div>
                        <div className='col-span-4 text-right'>Gold Ingots</div>
                    </div>
                    {
                        withdraws.map((item, index) => (
                            <div key={index} className='grid grid-cols-12 p-3 items-center text-white border-b border-[#E9BD73]/20'>
                                <div className='col-span-4 flex items-center gap-3 w-full'>{item.reduceAmount}</div>
                                <div className='col-span-4'>2025.09.15 12:04:27</div>
                                <div className='col-span-4 font-semibold text-[16px] text-right flex flex-col'>
                                    <span>{item.addAmount}</span>
                                    <span className={`text-[12px] ${item.status === 'Processing' ? 'text-[#E9BD73]' : 'text-gray-500'}`}>{item.status || 'Completed'}</span>
                                </div>
                            </div>
                        ))
                    }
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