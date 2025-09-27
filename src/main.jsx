import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PrivyProvider } from '@privy-io/react-auth'
import { Toaster } from 'sonner';

import App from './routers/routers.jsx'

// 引入全局样式（Tailwind + SCSS）
import "./styles/index.css"
import "./styles/index.scss"


createRoot(document.getElementById("root")).render(
     <PrivyProvider
        appId={import.meta.env.VITE_PRIVY_APP_ID}
        config={{
            loginMethods: ['email', 'sms'],
            appearance: {
            theme: 'dark',
            accentColor: '#6366f1',
            logo: '/public/logo.png'
            },
            embeddedWallets: {
            createOnLogin: 'users-without-wallets'
            }
        }}
    >
        <App />
        <Toaster
            position="top-right"
            toastOptions={{
                duration: 5000,
                classNames: {
                    success: '!bg-[#E9BD73] text-white !border-none',
                    error: '!bg-red-500 !text-white !border-none',
                    // 你可以继续定义 info / warning / action 等
                },
                // className: '!bg-[#E9BD73] text-white !border-none',
                // actionButtonClassName: 'text-yellow-200 font-bold'
            }}
            />
    </PrivyProvider>
    
)