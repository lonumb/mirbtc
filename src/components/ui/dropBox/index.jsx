import { useEffect, useRef, useState } from 'react';
import './index.scss'

export function DropBox(props){

    const { title, position='',effect='effect_down',children,className,wrapClassName,trigger='hover' } = props
    const [status,setStatus] = useState(false)

    const changeStatus = (event)=>{
        event.stopPropagation();
        // console.log(event)
        trigger==='click' && setStatus(!status)
    }

    return (
        <div className={`dropMenuModule h-full relative ${trigger==='hover' ?  'hover' : (status?'click':'')} ${wrapClassName||''}`} onClick={changeStatus}>
            {title}
            {
                children &&
                <div className={`absolute z-110 w-full pt-1 ${effect}`} dataset="dropMenu">
                    <div className={`dropMenuList relative rounded-[12px] bg-black shadow-[0_4px_12px_rgba(0,0,0,0.2)] ${position}`}>
                        {children}
                    </div>
                </div>
            }
        </div>
    )
}

export default DropBox;

