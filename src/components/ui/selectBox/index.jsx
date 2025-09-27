import React,{ useEffect, useState, useMemo, useRef, useContext, createContext } from 'react'

const SelectContextData = createContext({
    onChange: ()=>{},
    selected: {},
});



const SelectBox = (props)=>{

    const { mustSelectOne=true } = props
    const listRef = useRef()
    const [selected,setSelected]=useState({})
    const [status,setStatus] = useState(false);

    useEffect(()=>{
        setSelected(getDefaultValue(props.value) || {});
    },[props.value,props.children,mustSelectOne])

    // bug ,
    const getDefaultValue = (value)=>{
        
        const list = props.children

        if(!Array.isArray(list)){
            return list.props;
        }

        if(Array.isArray(list) && list.length===0) return;

        if(value===null || value===undefined){
            return mustSelectOne ? list[0].props : null;
        }

        let obj = null;
        list.forEach(val=>{
            if(val.props.value===value){
                obj = {
                    ...val.props
                }
            }
        });
        return obj;
    }


    const onChange = (item)=>{
        console.log(item,1)
        if(props.disabled) return
        setStatus(false);
        setSelected({...item})
        console.log(item,2)
        props.onChange && props.onChange(item.value,item);
    }

    const click = (e)=>{
        !status && props.onClick && props.onClick()
        setStatus(!status,e)
    }

    const getBoard = useMemo(()=>{
        let reDir = props.dir === 'right' ? {right:'0'} : {}
        if(status){
            return {opacity:1,maxHeight:'360px',top:'110%',...reDir}
        }else{
            return {opacity:0,maxHeight:0,top:"100%",border:0,...reDir}
        }

    },[status])


    return (
        <SelectContextData.Provider value={{ onChange, selected }}>
            <div className={`selectBox relative items-center flex-shrink-0 w-full ${props.outClass}`} tabIndex={0} onBlur={()=>setStatus(false)}>
                <div className={`flex items-center justify-between cursor-pointer ${props.className}`} onClick={(e)=>click(e)} >
                    {props.addonBefore}
                    <EmptyWrap type={!!props.addonBefore}>
                        <div className={`${props.applyType || ''}`}>
                            { !props.simple ? (selected.children || <span className='text-gray-400'>{props.placeholder}</span>) : ''}
                        </div>
                        <div className={`text_3 icon ${props.icon || 'p-icon-Down'} ${props.iconSize || 'fs_24'}`}></div>
                    </EmptyWrap>
                </div>
                <div className={`selectBoxList absolute overflow-x-hidden overflow-y-auto z-100 bg-black border border-1 border-[#333] 
                    opacity-20
                    transition-all duration-200
                    white-space:nowrap
                    mt-1 rounded-[12px] ${props.simple?"":"w-full"}`} style={getBoard}>
                    <div className="p-4 flex flex-col gap-2" ref={listRef}>
                        {props.children}
                    </div>
                </div>
            </div>
        </SelectContextData.Provider>

    )
}

function EmptyWrap({type,children}){
    return type?<div className='flex align_center justify_between'>{children}</div>:children
}




// option
export const Option = (props)=>{

    const {value,className,children} = props
    const { onChange, selected} = useContext(SelectContextData)

    return (
        <div onClick={()=>{!props.disabled && onChange(props)}}
            className={`py_4 cursor-pointer  ${selected.value === value ? "font-extrabold text-[#E9BD73]": ""} ${className || ""}`}>
            {children}
        </div>
    )
}





SelectBox.Option = Option;

export default SelectBox;




