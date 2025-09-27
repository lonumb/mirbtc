import { usePrivy, useLoginWithEmail, useLoginWithTelegram, useLoginWithOAuth } from '@privy-io/react-auth';
import { useState, useEffect } from 'react';

const Login = () => {
    // const { authenticated } = usePrivy();

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const loginWithEmail = useLoginWithEmail();
    const [email, setEmail] = useState('');
    const [emailStep, setEmailStep] = useState(1);
    const [emailCode, setEmailCode] = useState('');
    const [error, setError] = useState('');
    
    // 邮箱验证码登录流程
    const handleSendEmailCode = async () => {
        setIsLoading(true);
        setError('');
        try {
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
                setError('请输入有效邮箱');
                setIsLoading(false);
                return;
            }
            await loginWithEmail.sendCode({ email });
            setEmailStep(2);
        } catch (e) {
            setError('验证码发送失败，请重试');
        } finally {
            setIsLoading(false);
        }
    };

    const handleEmailCodeLogin = async () => {
        setIsLoading(true);
        setError('');
        try {
            if (!/^\d{4,8}$/.test(emailCode)) {
                setError('请输入有效验证码');
                setIsLoading(false);
                return;
            }
            await loginWithEmail.loginWithCode({ code: emailCode });
        } catch (e) {
            setError('验证码错误或已失效');
        } finally {
            setIsLoading(false);
        }
    };
 
    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/large/01.jpg')" }}>
                <div className="absolute inset-0 bg-black/80"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 via-yellow-900/20 to-yellow-800/90"></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
                <div className="max-w-[900px] w-full">
                    {/* Login Card */}
                    <div className="bg-black/100 rounded-[24px] shadow-2xl p-10 flex">
                    {/*  */}
                        <div className='flex-1 text-white'>
                            <img src='/images/logo-color.png' />
                            <div className='pl-0 md:pl-5'>
                                <div className='text-[36px] font-extrabold mt-12'>Welcome! </div>
                                <div className='text-[20px] opacity-80 leading-[1.2] mt-4'>Sign in or create account<br />
                                our account is also your wallet. </div>
                            </div>
                        </div>

                        <div className="flex-1">
                            <div className="text-white font-bold text-[16px] text-center">Continue With Email</div>
                            <div className='mt-4'>
                                
                                { emailStep === 1 && <LoginStepEmail email={email} setEmail={setEmail} setEmailStep={setEmailStep} /> }

                                { emailStep === 2 && <LoginStepCode email={email} setEmailCode={setEmailCode} handleEmailCodeLogin={handleEmailCodeLogin} isLoading={isLoading} error={error} /> }

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;


function LoginStepEmail({ email, setEmail, setEmailStep }: any) {

    const [error, setError] = useState('');

    // 验证邮箱格式
    const isValidEmail = (email: string) => {
        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
        return emailRegex.test(email);
    };

    // 检查按钮是否应该被禁用
    const isButtonDisabled = !email.trim() || !isValidEmail(email);

    // 处理按钮点击
    const handleNextClick = () => {
        setError('');
        
        if (!email.trim()) {
            setError('Please enter your email address');
            return;
        }
        
        if (!isValidEmail(email)) {
            setError('Please enter a valid email address');
            return;
        }
        
        setEmailStep(2);
    };

    return (
        <div className=''>
            <input
                className='w-full h-14 px-5 rounded-[12px] text-white bg-[#222222] focus:outline-none border border-[#222222] focus:outline-none focus:ring-1 focus:ring-[#E9BD73]'
                type="email"
                placeholder="Enter Your Email"
                value={email}
                onChange={e => {
                    setEmail(e.target.value);
                    setError(''); // 清除错误信息当用户输入时
                }}
                required
                pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
            />
            
            {/* 错误信息显示 */}
            {error && (
                <div className="mt-2 text-red-400 text-sm">
                    {error}
                </div>
            )}
            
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
    );
}

function LoginStepCode({ email, emailCode, setEmailCode, handleEmailCodeLogin, isLoading }: any) {
    return (
        <div>
            <div className="mb-4">
                <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-orange-400/30 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="请输入邮箱收到的验证码"
                    value={emailCode}
                    onChange={e => setEmailCode(e.target.value.replace(/\D/g, ''))}
                    disabled={isLoading}
                    maxLength={8}
                />
            </div>
            <button
                onClick={handleEmailCodeLogin}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-orange-500 via-yellow-400 to-yellow-300 hover:from-orange-400 hover:via-yellow-300 hover:to-yellow-200 text-white font-bold py-3 px-6 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-orange-500/25 mb-2"
            >
                {isLoading ? '登录中...' : '验证并登录'}
            </button>
            <button
                onClick={() => { setEmailStep(1); setEmailCode(''); setError(''); }}
                disabled={isLoading}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-6 rounded-xl transition-all duration-300 mb-2"
            >返回修改邮箱</button>
        </div>
    )
}


function LoginSuccess(){

    const { user, authenticated, ready, logout } = usePrivy();
    // const [wallet, setWallet] = useState(null);

    useEffect(() => {
        if (ready && authenticated && user) {
            try {
                // 如果用户没有钱包，会自动创建
                // user.createWallet({ chain: 'ethereum' }).then(res=>{
                //     console.log('Privy Wallet:', res);
                //     setWallet(res);
                // }).catch(err => {
                //     console.error('创建钱包失败:', err);
                // });
            } catch (err) {
                console.error('创建钱包失败:', err);
            }
        }
    }, [ready, authenticated, user]);

    console.log(user)

    return (
        <div className="text-center space-y-6">
            <div>
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-orange-400 to-yellow-300 rounded-full flex items-center justify-center">
                    <span className="text-3xl">🎉</span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Welcome Back!</h2>
                <p className="text-gray-400 text-sm mb-4">
                    Successfully connected to your wallet
                </p>
            </div>

            {/* User Info */}
            {user && (
                <div className="bg-slate-800/50 border border-orange-400/30 rounded-xl p-4">
                    <div className="text-left space-y-2">
                        {user.wallet?.address && (
                            <div>
                                <span className="text-orange-300 text-sm font-medium">Wallet Address:</span>
                                <p className="text-white font-mono text-sm break-all">
                                    {user.wallet.address}
                                </p>
                            </div>
                        )}
                        {user.email?.address && (
                            <div>
                                <span className="text-orange-300 text-sm font-medium">Email:</span>
                                <p className="text-white text-sm">{user.email.address}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
                <button
                    onClick={() => window.location.href = '/'}
                    className="w-full bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-400 hover:to-yellow-300 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                    🏠 Go to Dashboard
                </button>
                <button
                    onClick={logout}
                    className="w-full bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300"
                >
                    🚪 Logout
                </button>
            </div>
        </div>
    )
}

function LoginPhone({isLoading}: any) {

    const [country, setCountry] = useState('CN');
    const [phone, setPhone] = useState('');

    return (
        <form className="space-y-4">
            <div className="flex mb-4">
                <select
                    className="px-3 py-3 rounded-l-lg bg-gray-800 text-white border-t border-b border-l border-orange-400/30 focus:outline-none"
                    value={country}
                    onChange={e => setCountry(e.target.value)}
                    disabled={isLoading}
                    style={{ minWidth: 80 }}
                >
                    <option value="CN">🇨🇳 +86</option>
                    <option value="US">🇺🇸 +1</option>
                </select>
                <input
                    type="tel"
                    className="flex-1 px-4 py-3 rounded-r-lg bg-gray-800 text-white border-t border-b border-r border-orange-400/30 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="请输入手机号"
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                    disabled={isLoading}
                    maxLength={15}
                />
            </div>
        </form>
    )
}


function LoginGoogle(){

    const { loading, initOAuth } = useLoginWithOAuth();

    // Google 登录
    const handleGoogleLogin = async () => {
        try {
            await initOAuth({ provider: 'google' });
        } catch (e) {
            // 可选：处理错误
            console.error(e);
        }
    };

    return (
        <div onClick={handleGoogleLogin} style={{ marginTop: 8 }}
            // disabled={loading}
            className="w-full bg-white text-gray-800 font-bold py-3 px-6 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg border border-gray-300 flex items-center justify-center space-x-2 mb-2"
        >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6 mr-2" />
            {loading ? '登录中...' : '使用 Google 登录'}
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
            className="w-full text-white font-bold py-3 rounded-full text-[16px] transition-all duration-300 
                transform border border-gray-700 flex items-center justify-center space-x-2 mb-2 cursor-pointer">
            <img src="/images/icon/twitter.svg" alt="Twitter" className="w-6 h-6 mr-2" />
            {loading ? 'Continue ...' : 'Continue With X'}
        </div>
    )
}

function LoginTelegram(){

    const { state, login } = useLoginWithTelegram();
    // {
    //     onComplete: ({ user, isNewUser, wasAlreadyAuthenticated, loginMethod, loginAccount }) => {
    //         console.log('登录成功:', user);
    //         console.log('新用户:', isNewUser);
    //         console.log('是否已认证:', wasAlreadyAuthenticated);
    //         console.log('登录方法:', loginMethod);
    //         console.log('登录账号:', loginAccount);
    //         // 这里可以处理跳转或把用户信息保存到后端
    //     },
    //     onError: (error) => {
    //         console.error('登录失败:', error);
    //     },
    // }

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
            className="w-full text-white font-bold py-3 rounded-full text-[16px] transition-all duration-300 transform border border-gray-700 flex items-center justify-center space-x-2 mb-2"
        >
            <img src="/images/icon/telegram.svg" alt="Telegram" className="w-6 h-6 mr-2" />
            {state.status === 'loading' ? 'Continue ...' : 'Continue With Telegram'}
        </div>
    )
}

