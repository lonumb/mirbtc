
import TopUp from '../profile/topup'
import TopupHistory from './topup-history'
import WithdrawHistory from './withdraw-history'


const AccountPage = () => {

    return (
        <div className="relative">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/large/01.jpg')" }}>
                <div className="absolute inset-0 bg-black/90"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 via-yellow-900/20 to-yellow-800/90"></div>
            </div>

            <div className="min-h-screen m-auto max-w-[1100px] w-full pt-30 relative z-10 px-3 py-6">
                <div className='flex flex-col gap-3'>
                    <TopUp type="cus" />
                    <div className='flex-1 flex flex-col md:flex-row gap-3'>
                        <TopupHistory />
                        <WithdrawHistory />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;





