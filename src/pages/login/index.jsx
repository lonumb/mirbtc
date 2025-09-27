import { usePrivy, useLoginWithEmail, useLoginWithTelegram, useLoginWithOAuth } from '@privy-io/react-auth';
import { useState, useEffect, useCallback, use, useMemo } from 'react';
import { Link } from 'react-router-dom';

import { toast } from 'sonner';

import { CopyBox,SelectBox } from '../../components/ui';
import { string } from '../../utils';

import { TelegramIcon,TwitterIcon } from '../icon'

// 
const Login = () => {
    const { ready, authenticated, user } = usePrivy();

    const [email, setEmail] = useState('');
    const [loginStep, setLoginStep] = useState(1);
    const [metadataUpdated, setMetadataUpdated] = useState(false);

    // 使用 useCallback 避免 useEffect 依赖问题
    const updateUserData = useCallback(async () => {
        if (!user) return;
        
        try {
            const metadata = {
                nickname: "lonumb",
                level: 5
            };

            // 读取用户现有的自定义元数据
            const existingMetadata = user.customMetadata || {};
            console.log('Existing user metadata:', existingMetadata);
            
            // 合并新的元数据
            const updatedMetadata = { ...existingMetadata, ...metadata };
            console.log('Updated metadata to save:', updatedMetadata);
            
            
            // 注意：Privy 的 customMetadata 是只读的，需要通过后端 API 更新
            // 这里您可以调用您的后端API来保存用户元数据
            // await fetch('/api/users/metadata', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({ 
            //         userId: user.id, 
            //         email: user.email?.address,
            //         ...metadata 
            //     })
            // });
            
            setMetadataUpdated(true);
            toast.success(`Welcome ${metadata.nickname}! Profile data prepared.`);
            console.log('User metadata prepared for backend save:', metadata);
            
            // 切换到用户信息页面
            setLoginStep(3);
            
        } catch (error) {
            console.error('Failed to prepare user metadata:', error);
            toast.error('Failed to prepare user profile');
        }
    }, [user]);

    useEffect(() => {
        if (authenticated && user && ready && !metadataUpdated) {
            // 当用户认证成功时，设置自定义元数据
            updateUserData();
        }
        console.log('authenticated', authenticated, user, ready);
    }, [authenticated, user, ready, metadataUpdated, updateUserData]);


    return (
        <div className="relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/large/01.jpg')" }}>
                <div className="absolute inset-0 bg-black/90"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 via-yellow-900/20 to-yellow-800/90"></div>
            </div>

            {
                ready &&
                <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
                    { !authenticated && loginStep === 1 && <LoginStepEmail email={email} setEmail={setEmail} setLoginStep={setLoginStep} /> }
                    { !authenticated && loginStep === 2 && <LoginStepCode email={email} setLoginStep={setLoginStep} /> }
                    { loginStep === 3 && <LoginStepUser user={user} setLoginStep={setLoginStep} /> }
                    { loginStep === 4 && <LoginStepEnd user={user} setLoginStep={setLoginStep} /> }
                </div>
            }
        </div>
    );
};

export default Login;


function LoginStepEmail({ email, setLoginStep, setEmail }) {

    // 验证邮箱格式
    const isValidEmail = (email) => {
        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
        return emailRegex.test(email);
    };

    // 检查按钮是否应该被禁用
    const isButtonDisabled = !email.trim() || !isValidEmail(email);

    // 处理按钮点击
    const handleNextClick = () => {
        if (!email.trim()) {
            toast.error('Please enter your email address');
            return;
        }
        
        if (!isValidEmail(email)) {
            toast.error('Please enter a valid email address');
            return;
        }
        
        setLoginStep(2);
    };

    return (
        <div className="max-w-[900px] min-h-[480px] w-full bg-black/100 rounded-[24px] shadow-2xl p-6 md:p-10 flex flex-col md:flex-row">
            <div className='flex-1 text-white text-center md:text-left'>
                <div className='flex justify-center md:justify-start'><img src='/images/logo-color.png' /></div>
                <div className='pl-0 md:pl-5'>
                    <div className='text-[28px] md:text-[36px] font-extrabold mt-8 md:mt-12'>Welcome! </div>
                    <div className='text-[16px] md:text-[20px] opacity-80 leading-[1.2] mt-2 md:mt-4'>Sign in or create account<br />
                    our account is also your wallet. </div>
                </div>
            </div>

            <div className="flex-1 mt-10 md:mt-0">
                <div className="text-white font-bold text-[16px] text-center  mb-5 " onClick={()=>toast.error('Please enter your email address')}>Continue With Email</div>
                <input
                    className='w-full h-14 px-5 text-white rounded-[12px] text-white bg-[#222222] focus:outline-none border border-[#222222] focus:outline-none focus:ring-1 focus:ring-[#E9BD73]'
                    type="email"
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                
                <div  
                    onClick={isButtonDisabled ? undefined : handleNextClick}
                    className={`mt-6 px-5 py-3 rounded-full font-bold text-center text-gray-900 shadow-md text-[14px] md:text-[16px] transition-all duration-300 ${
                        isButtonDisabled 
                            ? 'bg-[#E9BD73]/50 cursor-not-allowed opacity-50' 
                            : 'bg-[#E9BD73] cursor-pointer hover:bg-[#E9BD73]/90'
                    }`}
                >
                    Next
                </div>
                <div className="flex items-center justify-center my-6">
                    <div className="flex-1 h-px bg-gray-700"></div>
                    <span className="px-4 text-gray-400 text-[12px]">OR</span>
                    <div className="flex-1 h-px bg-gray-700"></div>
                </div>
                {/* <LoginGoogle /> */}
                <LoginTwitter />
                <LoginTelegram />
                <div className='text-[14px] text-center text-gray-400 opacity-80 mt-8'>
                    By continuing you agree to <span className='font-extrabold'>Terms</span> & <span className='font-extrabold'>Policy</span>
                </div>
            </div>
        </div>
    );
}

function LoginStepCode({ email, setLoginStep }) {

    const loginWithEmail = useLoginWithEmail();
    const [emailCode, setEmailCode] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [countdown, setCountdown] = useState(0); // 添加倒计时状态


    useEffect(() => {
        if(!email) {
            setLoginStep(1);
            return;
        }
        
        // 只在验证码未发送时发送
       sendEmailCode();
    }, [email]); // 添加正确的依赖项

    // 倒计时效果
    useEffect(() => {
        let timer;
        if (countdown > 0) {
            timer = setTimeout(() => {
                setCountdown(countdown - 1);
            }, 1000);
        }
        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [countdown]);

    // 邮箱验证码登录流程
    const sendEmailCode = async () => {
        if (countdown > 0) return; // 如果已经发送过或倒计时中，不重复发送
        
        try {
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
                const errorMsg = 'Please enter a valid email address';
                toast.error(errorMsg);
                return;
            }
            await loginWithEmail.sendCode({ email });
            setCountdown(60); // 开始60秒倒计时
            toast.success('Verification code sent successfully!');
        } catch (error) {
            const errorMsg = 'Failed to send verification code, please try again';
            toast.error(errorMsg);
            console.error('Send email code error:', error);
        }
    };

    // 处理验证码登录
    const handleEmailCodeLogin = async () => {
        setIsLoading(true);
        try {
            if (!/^\d{4,8}$/.test(emailCode)) {
                toast.error('Please enter a valid verification code');
                setIsLoading(false);
                return;
            }
            const result = await loginWithEmail.loginWithCode({ code: emailCode });
            console.log('Login successful:', result);
            toast.success('Login successful!');
            
        } catch (error) {
            toast.error(error?.message || 'Verification code is incorrect or expired');
        } finally {
            setIsLoading(false);
        }
    };

    // 验证邮箱格式
    const isValidCode = (code) => {
        const codeRegex = /^[0-9]{6,8}$/i;
        return codeRegex.test(code);
    };

    // 检查按钮是否应该被禁用
    const isButtonDisabled = !emailCode.trim() || !isValidCode(emailCode);

    return (
        <div className="max-w-[900px] min-h-[480px] w-full bg-black/100 rounded-[24px] shadow-2xl p-6 md:p-10 flex flex-col md:flex-row">
            <div className='flex-1 text-white text-center md:text-left'>
                <div className='md:hidden mb-10'><img className='cursor-pointer' onClick={()=>setLoginStep(1)} src='/images/icon/prev.svg' /></div>
                <div className='flex justify-center md:justify-start'><img src='/images/logo-color.png' /></div>
                <div className='pl-0 md:pl-5 hidden md:block'>
                    <div className='text-[28px] md:text-[36px] font-extrabold mt-8 md:mt-12'>Welcome! </div>
                    <div className='text-[16px] md:text-[20px] opacity-80 leading-[1.2] mt-2 md:mt-4'>Sign in or create account<br />
                    our account is also your wallet. </div>
                </div>
            </div>

            <div className="flex-1 md:mt-0">
                <div className='hidden md:block'><img className='cursor-pointer' onClick={()=>setLoginStep(1)} src='/images/icon/prev.svg' /></div>
                <div className='text-white text-center md:text-left'>
                    <div className='text-[24px] font-extrabold mt-12'>We sent you a code</div>
                    <div className='text-[16px] opacity-80 leading-[1.2] mt-2'>Enter it below to verify: {email}</div>
                    {countdown > 0 && (
                        <div className='text-[14px] text-[#E9BD73] mt-2'>
                            You can resend the code in {countdown} seconds
                        </div>
                    )}
                </div>
                <div className='mt-6'>
                    <div className="relative flex items-center">
                        <input
                            type="text"
                            className="w-full h-14 px-5 pr-24 rounded-[12px] text-white bg-[#222222] focus:outline-none border border-[#222222] focus:outline-none focus:ring-1 focus:ring-[#E9BD73]"
                            placeholder="Enter Code"
                            value={emailCode}
                            onChange={e => {
                                setEmailCode(e.target.value.replace(/\D/g, ''));
                            }}
                            disabled={isLoading}
                            maxLength={6}
                        />
                        
                        {/* 发送按钮 */}
                        <button
                            onClick={sendEmailCode}
                            disabled={countdown > 0 || isLoading}
                            className={`absolute right-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                                countdown > 0
                                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                    : 'bg-[#E9BD73] text-white hover:bg-[#E9BD73]/90 cursor-pointer'
                            }`}
                        >
                            {countdown > 0 ? `${countdown}s` : <span className='hover:text-[#E9BD73]'>Send Again</span>}
                        </button>
                    </div>
                </div>
                <div  
                    onClick={isButtonDisabled ? undefined : handleEmailCodeLogin}
                    className={`mt-6 px-5 py-3 rounded-full font-bold text-center text-gray-900 shadow-md text-[14px] md:text-[16px] transition-all duration-300 ${
                        isButtonDisabled 
                            ? 'bg-[#E9BD73]/50 cursor-not-allowed opacity-50' 
                            : 'bg-[#E9BD73] cursor-pointer hover:bg-[#E9BD73]/90'
                    }`}
                >
                {isLoading ? 'Next...' : 'Next'}
                </div>
            </div>
        </div>
    )
}

function LoginStepUser({ user,setLoginStep }) {
    
    const [isLoading, setIsLoading] = useState(false);
    const [info,setInfo] = useState({
        username: '',
        region: '',
        checked: false,
    });

    const changeValue = (key, value) => {
        console.log(key, value);
        setInfo({ ...info, [key]: value });
    }

    const submitUserinfo = () => {
        setLoginStep(4);
    };

    const isButtonDisabled = useMemo(() => {
        if(info.username.length < 2 || info.username.length > 20) return true;
        if(info.region.length < 2 || info.region.length > 20) return true;
        if(!info.checked) return true;
        return false;

    }, [info]);

    return (
        <div className="max-w-[900px] min-h-[480px] w-full bg-black/100 rounded-[24px] shadow-2xl p-6 md:p-10 flex flex-col md:flex-row">
            <div className='flex-1 text-white text-center md:text-left'>
                <div className='flex justify-center md:justify-start'><img src='/images/logo-color.png' /></div>
                <div className='pl-0 md:pl-5'>
                    <div className='text-[28px] md:text-[36px] font-extrabold mt-8 md:mt-12'>Welcome, New Hero! </div>
                    <div className='text-[16px] md:text-[20px] opacity-80 leading-[1.2] mt-2 md:mt-4'> Let's finish setting up your account.</div>
                </div>
            </div>

            <div className="flex-1 text-white mt-10 md:mt-0">
                <div className="flex flex-col gap-2">
                    <label className='text-[16px]'>Username</label>
                    <input
                        type="text"
                        className="w-full h-14 px-5 rounded-[12px] text-white bg-[#222222] focus:outline-none focus:outline-none focus:ring-1 focus:ring-[#E9BD73]"
                        placeholder="Enter Your Username"
                        value={info.username}
                        onChange={e => setInfo({ ...info, username: e.target.value }) }
                        disabled={isLoading}
                        maxLength={6}
                    />
                </div>
                <div className="flex flex-col gap-2 mt-6">
                    <label className='text-[16px]'>Region</label>
                    <SelectBox outClass="bg-[#222222] focus:outline-none focus:ring-1 focus:ring-[#E9BD73] rounded-[12px]" className="h-14 px-5"
                        value={info.region}
                        placeholder="Select Region"
                        onChange={(value) => changeValue('region', value)}>
                        <SelectBox.Option value="US">United States</SelectBox.Option>
                        <SelectBox.Option value="CA">Canada</SelectBox.Option>
                        <SelectBox.Option value="GB">United Kingdom</SelectBox.Option>
                        <SelectBox.Option value="AU">Australia</SelectBox.Option>
                        <SelectBox.Option value="DE">Germany</SelectBox.Option>
                        <SelectBox.Option value="FR">France</SelectBox.Option>
                        <SelectBox.Option value="JP">Japan</SelectBox.Option>
                    </SelectBox>
                    {/* <input
                        type="text"
                        className="w-full h-14 px-5 pr-24 rounded-[12px] text-white bg-[#222222] focus:outline-none border border-[#222222] focus:outline-none focus:ring-1 focus:ring-[#E9BD73]"
                        placeholder="Select Region"
                        value={info.region}
                        onChange={e => setInfo({ ...info, region: e.target.value }) }
                        disabled={isLoading}
                        maxLength={6}
                    /> */}
                </div>
                <div className='mt-6 ml-2'>
                    <CheckedBox checked={info.checked} setChecked={value=>setInfo({...info, checked: value})}>
                        <span className='text-[14px] text-gray-400'>I am at least 16 years old</span>
                    </CheckedBox>
                    
                </div>
                <div  
                    onClick={isButtonDisabled ? undefined : submitUserinfo}
                    className={`mt-6 px-5 py-3 rounded-full font-bold text-center text-gray-900 shadow-md text-[14px] md:text-[16px] transition-all duration-300 ${
                        isButtonDisabled 
                            ? 'bg-[#E9BD73]/50 cursor-not-allowed opacity-50' 
                            : 'bg-[#E9BD73] cursor-pointer hover:bg-[#E9BD73]/90'
                    }`}
                    >
                    {isButtonDisabled ? 'Next...' : 'Next'}
                </div>
            </div>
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

function LoginStepEnd() {

    return (
        <div className="max-w-[900px] min-h-[480px] w-full bg-black/100 rounded-[24px] shadow-2xl p-6 md:p-10 flex flex-col md:flex-row">
            <div className='flex-1 text-white text-center md:text-left'>
                <div className='flex justify-center md:justify-start'><img src='/images/logo-color.png' /></div>
                <div className='pl-0 md:pl-5'>
                    <div className='text-[28px] md:text-[36px] font-extrabold mt-8 md:mt-12'>Welcome, Lonumb! </div>
                    <div className='text-[16px] md:text-[20px] opacity-80 leading-[1.2] mt-2 md:mt-4'> Your account & wallet are ready. </div>
                </div>
            </div>

            <div className="flex-1 text-white mt-10 md:mt-0">
                
                <div className='bg-[#181818] rounded-[12px] p-5 flex flex-col'>
                    <div className='text-[#E9BD73] text-[20px] font-extrabold'>My Wallet Address</div>
                    <div>
                        {
                            wallets.map((item, index) => (
                                <div key={index} className='mt-3 border-b border-b-gray-800 pb-3 cursor-pointer group'>
                                    
                                    <CopyBox text={item.address} iconClass="w-4 h-4" block>
                                        <div className='flex items-center gap-3 w-full'>
                                            <div className='w-8 h-8 rounded-full bg-[#222222] flex items-center justify-center'>
                                                <img src={`/images/wallet/${item.chainName}.png`} className='w-[28px] h-[28px]' />
                                            </div>
                                            <div>
                                                <div className='text-[14px] font-extrabold group-hover:text-[#E9BD73]'>{item.chainName}</div>
                                                <div className='text-[12px] opacity-70'>{string.encrypt(item.address,16,6)}</div>
                                            </div>
                                        </div>
                                    </CopyBox>

                                    
                                </div>
                            ))
                        }
                    </div>
                </div>

                <div  
                    className={`mt-6 px-5 py-3 rounded-full font-bold text-center text-gray-900 shadow-md text-[14px] md:text-[16px] transition-all duration-300 
                        bg-[#E9BD73] cursor-pointer hover:bg-[#E9BD73]/90`}
                    >
                    <Link to="/account" className='block' >Go to My Account</Link>
                </div>

            </div>
        </div>
    )
}


function LoginTwitter(){

    const { loading, initOAuth } = useLoginWithOAuth();
    

    const handleTwitterLogin = async () => {
        try {
            await initOAuth({ provider: 'twitter' });
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div onClick={handleTwitterLogin} style={{ marginTop: 8 }}
            // disabled={loading}
            className="group w-full text-white font-bold py-3 rounded-full text-[16px] transition-all duration-300 
                transform border border-gray-700 flex items-center justify-center space-x-2 mb-2 cursor-pointer hover:border-[#E9BD73] hover:text-[#E9BD73]">
            <TwitterIcon className="w-6 h-6 mr-2" />
            {loading ? 'Continue ...' : 'Continue With X'}
        </div>
    )
}

function LoginTelegram(){

    const { state, login } = useLoginWithTelegram();

    // Telegram 登录
    const handleTelegramLogin = async () => {
        try {
            await login();
        } catch (e) {
            // 可选：处理错误
            console.error(e);
        }
    };

    return (
        <div onClick={handleTelegramLogin} style={{ marginTop: 8 }}
            // disabled={loading}
            className="group w-full text-white font-bold py-3 rounded-full text-[16px] transition-all duration-300 transform border border-gray-700 flex 
            items-center justify-center space-x-2 mb-2 hover:border-[#E9BD73] hover:text-[#E9BD73]"
        >
            <TelegramIcon className="w-6 h-6 mr-2" />
            {state.status === 'loading' ? 'Continue ...' : 'Continue With Telegram'}
        </div>
    )
}


function CheckedBox({ checked, setChecked, children }) {
    return (
        <div className='flex items-center gap-2 cursor-pointer group' onClick={() => setChecked(!checked)}>
            <div className={`w-[18px] h-[18px] rounded-[4px] border-2 flex items-center justify-center group-hover:border-[#E9BD73] transition-all ${
                checked 
                    ? 'border-[#E9BD73] bg-[#E9BD73]' 
                    : 'border-gray-500 bg-transparent'
            }`}>
                {checked && <div className='icon p-icon-copySuccessfully text-black text-[20px]'></div>}
            </div>
            {children}
        </div>
    )
}   


