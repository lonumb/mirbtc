
import { useState, useRef } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { toast } from 'sonner';


const CopyBox = ({text,onCopy,iconClass,block,children, customChildren})=>{

    const copyRef = useRef({handle:null})
    const [chooseStatus,setChooseStatus] = useState(0)

    const copyFunc = ()=>{
        onCopy ? onCopy() : toast.success('Copied successfully ')
        setChooseStatus(1);

        clearTimeout(copyRef.current.handle);
        copyRef.current.handle = setTimeout(()=>{
            setChooseStatus(0);
        },1500);
    }

    if(block){
        return (
            <CopyToClipboard text={text} onCopy={copyFunc}>
                {
                    customChildren ? <div ref={copyRef}>{children}</div> : 
                    <div className={`flex flex-shrink-0 items-center cursor-pointer ${chooseStatus?'text_1':''}`} ref={copyRef}>
                        { children }
                        <div className={`cursor-pointer ${chooseStatus?'':'opacity-80'} ${iconClass}`}>
                            <img src='/images/icon/copy.svg' className={`w-full h-full ${chooseStatus?'opacity-40':''}`} />
                        </div>
                    </div>
                }
                
            </CopyToClipboard>
        )
    }

    return (
        <div className="flex flex-shrink-0 items-center" ref={copyRef}>
            { children }
            <CopyToClipboard text={text} onCopy={copyFunc}>
                <div className={`cursor-pointer ${chooseStatus?'':'opacity-80'} ${iconClass}`}>
                    <img src='/images/icon/copy.svg' className={`w-full h-full ${chooseStatus?'hidden':''}`} />
                </div>
            </CopyToClipboard>
        </div>
    )
}

export default CopyBox;

