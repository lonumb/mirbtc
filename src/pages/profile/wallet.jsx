import { usePrivy, useLoginWithEmail, useLoginWithTelegram, useLoginWithOAuth } from '@privy-io/react-auth';
import { useState, useEffect, useCallback, use, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

import { toast } from 'sonner';
import { CopyBox,DecimalBox,SelectBox,DropBox,ModalBox } from '../../components/ui';
import { string } from '../../utils';

import { ButtonGray, ButtonMain, InputBox, HiddenBox } from '../ui'

const tokens = [
    { chainName: 'BASE', token:"USDC", amount: 123123 },
    { chainName: 'SOL', token:"USDC", amount: 87.22 },
    { chainName: 'ETH', token:"USDT", amount: 98713.01 },
    { chainName: 'Bitcoin', token:"BTC", amount: 1.01 },
    { chainName: 'BSC', token:"BNB", amount: 43.32 },
    { chainName: 'ETH', token:"ETH", amount: 2.12 },
    { chainName: 'SOL', token:"SOL", amount: 143.09 },
]

export default function WalletInfo() {

    const [openExport, setOpenExport] = useState(false);
    const [openReceive, setOpenReceive] = useState(false);
    const [openSend, setOpenSend] = useState(false);
    const [openSuccess, setOpenSuccess] = useState(false);

    return (
        <div className="w-full bg-black/70 rounded-[16px] p-6 md:p-6 relative border-1 border-[#E9BD73]/10">

            <div className='flex gap-2 text-white items-center justify-between relative z-10'>
                <div className='flex gap-2 text-white items-start'>
                    <img src='/images/icon/wallet.svg' className='w-7 md:w-9 mr-1 md:mr-2' /> 
                    <div className='flex flex-col gap-1 md:gap-2'>
                        <div className='flex items-end gap-1 md:gap-2'>
                            <span className='text-[24px] md:text-[30px] leading-[1] font-extrabold'>$</span>
                            <DecimalBox block textClass='font-extrabold text-[24px] md:text-[30px] leading-[1]' value={241234} />
                        </div>
                        <span className='text-[12px] md:text-[14px]'>Crypto Amount</span>
                    </div>
                </div>
                <div className='flex gap-2 text-white hover:text-[#E9BD73] items-center cursor-pointer' onClick={() => setOpenExport(true)}>
                    <img src='/images/icon/export.svg' className='w-5' /> 
                    <span className='text-[14px]'>Export Wallet </span>
                </div>
            </div>

            <div className='flex gap-3 mt-4'>
                <ButtonGray className="w-30" onClick={() => setOpenSend(true)}>Send</ButtonGray>
                <ButtonGray className="w-30" onClick={() => setOpenReceive(true)}>Receive</ButtonGray>
            </div>

            <div className='border-b border-[#E9BD73]/20 border-dashed my-8'></div>

            <div className="flex-1 text-white mt-10 md:mt-0">
                
                <div className='text-gray-400 text-[12px]'>Crypto Amount</div>
                <div>
                    {
                        tokens.map((item, index) => (
                            <div key={index} className='flex justify-between items-center mt-3 border-b border-b-gray-800 pb-3 cursor-pointer group'>
                                
                                <div className='flex items-center gap-3 w-full'>
                                    <div className='w-8 h-8 rounded-full bg-[#222222] flex items-center justify-center'>
                                        <img src={`/images/token/${item.token}.png`} className='w-[28px] h-[28px]' />
                                    </div>
                                    <div>
                                        <div className='text-[14px] font-semibold group-hover:text-[#E9BD73]'>{item.token}</div>
                                        <div className='text-[12px] opacity-70'>{string.encrypt(item.chainName,16,6)}</div>
                                    </div>
                                </div>
                                <div className='ml-auto font-extrabold text-[16px]'>{item.amount}</div>

                                
                            </div>
                        ))
                    }
                </div>

            </div>

            <ExportDialog setOpenExport={setOpenExport} openExport={openExport}  />
            <ReceiveDialog setOpenReceive={setOpenReceive} openReceive={openReceive}  />
            <SendDialog setOpenSend={setOpenSend} openSend={openSend} setOpenSuccess={setOpenSuccess}  />
            <TopupSuccess openSuccess={openSuccess} setOpenSuccess={setOpenSuccess} />
            
        </div>
    )
}


const wallets = [
    { chainName: 'ETH', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
    { chainName: 'SOL', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
    { chainName: 'BSC', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
    { chainName: 'Bitcoin', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
    { chainName: 'BASE', address: '0xfbf1Cad03Bffc2c6Cee04Cd805bD6cd1E6ca8d6d' },
]

export function ExportDialog({ openExport, setOpenExport }) {

    const [chainName, setChainName] = useState('');
    const [isHidden, setIsHidden] = useState(false);
    

    useEffect(() => {
        if (openExport) {
            setChainName('');
        }
    }, [openExport])

    const chainNameValue = useMemo(() => {
        if(!chainName) return "";
        return "0x9e725Cf7265D12fd5f59499AFf1258CA92CAc74d"
    },[chainName,isHidden])

    return (
        <ModalBox isOpen={openExport} setIsOpen={setOpenExport} bodyClass={"max-w-[600px]"}>
            <div className="p-4 md:p-10">
                <h2 className="text-[36px] font-extrabold">Export Wallet </h2>
                <div className='rounded-[12px] bg-[#E9BD73]/10 p-4 mt-6 flex gap-2'>
                    <div className='icon p-icon-warn text-[#E9BD73] !text-[32px]'></div>
                    <div className='text-[16px] text-[#E9BD73]'>
                        <span>Copy either your private key to export your wallet. </span>
                        <span>Never share your private key  with anyone.</span>
                    </div>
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
                                                <div className='text-[12px] opacity-70'>{string.encrypt(item.address,16,6)}</div>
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
                        <label className='text-[16px]'>Private Key</label>
                        <HiddenBox hidden={isHidden} onChange={setIsHidden} />
                    </div>
                    <textarea value={isHidden ? "*********************************************************" : chainNameValue} className='bg-[#222222] focus:outline-none focus:ring-1 focus:ring-[#E9BD73] 
                        rounded-[12px] h-14 p-5 h-30 border border-[#E9BD73]/10'>
                    </textarea>
                </div>

                <div className="flex flex-col gap-2 mt-10">
                    <CopyBox text={chainNameValue} customChildren block>
                        <ButtonMain className={`w-50`} disabled={!chainName}>
                            Copy Private Key
                        </ButtonMain>
                    </CopyBox>
                </div>
            </div>
        </ModalBox>
    )
}

export function ReceiveDialog({ openReceive, setOpenReceive }) {

    const [chainName, setChainName] = useState('');
    const [isHidden, setIsHidden] = useState(false);
    

    useEffect(() => {
        if (openReceive) {
            setChainName('');
        }
    }, [openReceive])

    const chainNameValue = useMemo(() => {
        if(!chainName) return "";
        return "0x9e725Cf7265D12fd5f59499AFf1258CA92CAc74d"
    },[chainName,isHidden])

    return (
        <ModalBox isOpen={openReceive} setIsOpen={setOpenReceive} bodyClass={"max-w-[600px]"}>
            <div className="p-4 md:p-10">
                <h2 className="text-[36px] font-extrabold">Receive</h2>
                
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

export function SendDialog({ openSend, setOpenSend,setOpenSuccess }) {

    const [info, setInfo] = useState({
        chainName: '',
        recipient: '',
        amount: '',
    });
    

    useEffect(() => {
        if (openSend) {
            setInfo({
                chainName: '',
                recipient: '',
                amount: '',
            });
        }
    }, [openSend])

    const changeValue = (key, value) => {
        setInfo({ ...info, [key]: value });
    }

    return (
        <ModalBox isOpen={openSend} setIsOpen={setOpenSend} bodyClass={"max-w-[600px]"}>
            <div className="p-4 md:p-10">
                <h2 className="text-[36px] font-extrabold">Send</h2>
                
                <div className="flex flex-col gap-2 mt-6">
                    <label className='text-[16px]'>Network & currency</label>
                    <SelectBox outClass="bg-[#222222] focus:outline-none focus:ring-1 focus:ring-[#E9BD73] rounded-[12px]" className="h-16 px-5"
                        applyType="w-full pr-6"
                        value={info.chainName}
                        placeholder="Select Currency"
                        onChange={(value) => changeValue("chainName", value)}>
                        {
                            tokens.map((item, index) => (
                                <SelectBox.Option value={item.chainName} key={index}>
                                    <div key={index} className='flex justify-between items-center mt-3 border-b border-b-gray-800 pb-3 cursor-pointer group'>
                                        <div className='flex items-center gap-3 w-full'>
                                            <div className='w-8 h-8 rounded-full bg-[#222222] flex items-center justify-center'>
                                                <img src={`/images/token/${item.token}.png`} className='w-[28px] h-[28px]' />
                                            </div>
                                            <div>
                                                <div className='text-[14px] font-semibold group-hover:text-[#E9BD73]'>{item.token}</div>
                                                <div className='text-[12px] opacity-70'>{string.encrypt(item.chainName,16,6)}</div>
                                            </div>
                                        </div>
                                        <div className='ml-auto font-extrabold text-[16px]'>{item.amount}</div>
                                    </div>
                                </SelectBox.Option>
                                
                            ))
                        }
                    </SelectBox>
                </div>

                <div className="flex flex-col gap-2 mt-6">
                    <label className='text-[16px]'>Recipient</label>
                    <InputBox
                        type="text"
                        className="text-[16px] h-16"
                        placeholder="Enter Recipient Address"
                        value={info.recipient}
                        // disabled={loading}
                        onChange={value => changeValue("recipient", value)}
                    />
                </div>

                <div className="flex flex-col gap-2 mt-6">
                    <label className='text-[16px]'>Amount</label>
                    <InputBox
                        type="text"
                        className="text-[36px] h-20 font-extrabold"
                        placeholder="0"
                        value={info.amount}
                        // disabled={loading}
                        onChange={value => changeValue("amount", value)}
                    />
                </div>

                <div className="flex flex-col gap-2 mt-10">
                    <ButtonMain className={`py-5`} disabled={false} onClick={() => {
                        setOpenSend(false);
                        setOpenSuccess(true);
                    }}>
                        Confirm 
                    </ButtonMain>
                </div>
            </div>
        </ModalBox>
    )
}


export function TopupSuccess({ openSuccess, setOpenSuccess }) {
    return (
        <ModalBox isOpen={openSuccess} setIsOpen={setOpenSuccess} bodyClass={"max-w-[600px]"}>
            <div className="p-4 md:p-10 text-center">
                <div className='flex justify-center'><img src='/images/icon/pendding.svg' /></div>
                <h2 className="text-[36px] font-extrabold text-[#E9BD73]">Processing</h2>
                
                <div className='mt-4 text-[18px] text-white'>
                    Transaction in progress, please wait.
                </div>
                {/* <div className="flex items-center flex-col gap-2 mt-4">
                    <ButtonMain className="w-50" onClick={() => {
                        setOpenSuccess(false);
                        window.location.href = "/account";
                    }}>
                        Ok, got it!
                    </ButtonMain>
                </div> */}
            </div>
        </ModalBox>
    )
}