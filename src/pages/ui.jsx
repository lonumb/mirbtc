export function ButtonGray({ children, onClick, className }) {
    return (
        <div className={`text-center text-[14px] text-[#E9BD73] font-semibold cursor-pointer bg-[#181818] rounded-full transition-all duration-300 
            hover:bg-[#E9BD73] hover:text-black py-2 px-4 ${className || ''}`} onClick={onClick}>
            {children}
        </div>
    )
}

export function ButtonMain({ children, onClick, className, disabled, loading }) {
    return (
        <div  
            onClick={(disabled || loading) ? undefined : onClick}
            className={`px-5 py-3 rounded-full font-bold text-center text-gray-900 shadow-md text-[14px] md:text-[16px] transition-all duration-300 ${
                disabled 
                    ? 'bg-[#E9BD73]/50 cursor-not-allowed opacity-50' 
                    : 'bg-[#E9BD73] cursor-pointer hover:bg-[#E9BD73]/90'
            } ${className || ''}`}
            >
            {children}{loading ? ' ...' : ''}
        </div>
    )
}


export function InputBox({ value, onChange, placeholder, disabled, className, addonBefore, maxLength, type='text' }) {
    return (
        <div
            tabIndex={0}
            className={`w-full px-5 rounded-[12px] text-white bg-[#222222]
                focus-within:border-[#E9BD73] focus-within:ring-1 focus-within:ring-[#E9BD73]
                flex items-center ${className || ''}`}
        >
            <input
                type={type}
                className="w-full h-full bg-transparent focus:outline-none"
                placeholder={placeholder}
                value={value}
                onChange={e => onChange(e.target.value)}
                disabled={disabled}
                maxLength={maxLength}
            />
            {addonBefore}
        </div>
    );
}


export function HiddenBox({ hidden, onChange }) {

    const click = ()=>{
        onChange(!hidden);
    }

    return (
        <div onClick={click} className='cursor-pointer'>
            <img src={`/images/icon/${hidden ? 'hidden' : 'visible'}.svg`} />
        </div>
    )
}

export function MenuAction({ isActive }) {
  return (
    <div className='flex justify-center items-end h-2 w-full'>
      {/* 左边线 - 水平直线 */}
      <span className={`transition-all duration-500 origin-right ${isActive ? 'w-full' : 'w-0'} h-px bg-[#E9BD73] transition-all duration-300 transform origin-right`} 
        ></span>
      
      {/* 向上箭头 - CSS三角形实现 */}
      <span className='mx-1 w-0 h-0 border-l-[5px] border-r-[5px] border-b-[6px] 
                      border-l-transparent border-r-transparent border-b-[#E9BD73]
                      transition-opacity duration-500'
            style={{ opacity: isActive ? 1 : 0 }}></span>
      
      {/* 右边线 - 水平直线 */}
      <span className={`transition-all duration-500 origin-right ${isActive ? 'w-full' : 'w-0'} h-px bg-[#E9BD73] transition-all duration-300 transform origin-left`}
        ></span>
    </div>
  )
}


export function TabBox({ lists, value, onChange, className }) { 

    return (
        <div className='flex gap-6'>
            {
                lists.map((item) => 
                    <div className='flex flex-col cursor-pointer' key={item.key} onClick={_=>onChange(item.value)}>
                        <span className={`text-[12px] md:text-[14px] font-bold ${value===item.value  ? 'text-[#E9BD73]'   : 'text-gray-400 hover:text-white' }`} >{item.name}</span>
                        <MenuAction isActive={value===item.value}  />
                    </div>
                )
            }
            
        </div>
    )
}