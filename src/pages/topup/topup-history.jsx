import { usePrivy, useLoginWithEmail, useLoginWithTelegram, useLoginWithOAuth } from '@privy-io/react-auth';
import { useState, useEffect, useCallback, use, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

import { toast } from 'sonner';
import { CopyBox,DecimalBox,SelectBox,DropBox,ModalBox } from '../../components/ui';
import { string } from '../../utils';

import { ButtonGray, ButtonMain, InputBox, HiddenBox, MenuAction, TabBox } from '../ui'

const tokens = [
    { chainName: 'BASE', token:"USDC", amount: 123123,status:'Processing' },
    { chainName: 'SOL', token:"USDC", amount: 87.22 },
    { chainName: 'ETH', token:"USDT", amount: 98713.01 },
    { chainName: 'Bitcoin', token:"BTC", amount: 1.01 },
    { chainName: 'BSC', token:"BNB", amount: 43.32 },
    { chainName: 'ETH', token:"ETH", amount: 2.12 },
    { chainName: 'SOL', token:"SOL", amount: 143.09 },
]

const usds = [
    { reduceAmount: '20', addAmount:"+276" },
    { reduceAmount: '194', addAmount:"+1276" },
    { reduceAmount: '89', addAmount:"+2.89" },
    { reduceAmount: '29.3', addAmount:"+1576" },
]

const lists = [
    {name: "Crypto TOP-UP History", value: 1},
    {name: "$USD TOP-UP History", value: 2}
]

export default function TopupHistory() {

    const [choose, setChoose] = useState(1);

    return (
        <div className="w-full bg-black/70 rounded-[16px] p-6 md:p-6 relative border-1 border-[#E9BD73]/10">

            <div className='flex justify-between items-center'>
                <span className='text-[24px] md:text-[30px] leading-[37px] font-bold text-white'>TOP-UP</span>
            </div>

            <div className='border-b border-[#E9BD73]/20 border-dashed my-8'></div>
        
            <div className="flex-1 text-white">
                <TabBox lists={lists} value={choose} onChange={setChoose} />
                {
                    choose === 1 ?
                    <div className="mt-4">
                        <div className='bg-[#ffffff]/4 grid grid-cols-12 p-3 text-gray-400 text-[14px]'>
                            <div className='col-span-4'>Source</div>
                            <div className='col-span-4'>Time</div>
                            <div className='col-span-4 text-right'>Gold Ingots</div>
                        </div>
                        {
                            tokens.map((item, index) => (
                                <div key={index} className='grid grid-cols-12 p-3 items-center border-b border-[#E9BD73]/20'>
                                    <div className='col-span-4 flex items-center gap-2 md:gap-3 w-full'>
                                        <div className='w-8 h-8 rounded-full bg-[#222222] flex items-center justify-center'>
                                            <img src={`/images/token/${item.token}.png`} className='w-[28px] h-[28px]' />
                                        </div>
                                        <div>
                                            <div className='text-[14px] font-semibold group-hover:text-[#E9BD73]'>{item.token}</div>
                                            <div className='text-[12px] opacity-70'>{string.encrypt(item.chainName,16,6)}</div>
                                        </div>
                                    </div>
                                    <div className='col-span-4'>2025.09.15 12:04:27</div>
                                    <div className='col-span-4 font-semibold text-[16px] text-right flex flex-col'>
                                        <span>+{item.amount}</span>
                                        <span className={`text-[12px] ${item.status === 'Processing' ? 'text-[#E9BD73]' : 'text-gray-500'}`}>{item.status || 'Completed'}</span>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    :
                    <div className="mt-4">
                        <div className='bg-[#ffffff]/4 grid grid-cols-12 p-3 text-gray-400 text-[14px]'>
                            <div className='col-span-4'>$USD</div>
                            <div className='col-span-4'>Time</div>
                            <div className='col-span-4 text-right'>Gold Ingots</div>
                        </div>
                        {
                            usds.map((item, index) => (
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
                }
            </div>
        </div>
    )
}




