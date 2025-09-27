import { usePrivy, useLoginWithEmail, useLoginWithTelegram, useLoginWithOAuth } from '@privy-io/react-auth';
import { useState, useEffect, useCallback, use, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

import { toast } from 'sonner';

import { CopyBox,DecimalBox,SelectBox,DropBox } from '../../components/ui';
import { string } from '../../utils';


import TopUp from './topup'
import WalletInfo from './wallet'
import ClaimTH from './claim'

import { ButtonGray } from '../ui'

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

            <div className="min-h-screen m-auto max-w-[1100px] w-full pt-30 relative z-10 px-3 py-6">
                <div className='flex flex-col md:flex-row gap-3'>
                    <div className='flex-1 flex flex-col gap-3'>
                        <TopUp />
                        <ClaimTH />
                    </div>
                    <div className='flex-1'>
                        <WalletInfo />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;





