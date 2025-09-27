
import {math,validate} from "../../../utils"
import { useMemo } from "react";

/**
 * @value
 * @className {}
 * @block
 * @addonBefore { add custom}
 * @addonAfter { add custom}
 * @icon { display icon }
 * @iconSize { the default icon size is middle, large middle small}
 * @iconClass {custom styles for icons}
 * @iconText
 * @valuePop
 * @len {decimal}
 * @plen {popover decimal}
 * @noThousand
 * @largeSymbol
 * @round    up/down/ceil/floor   default[floor]
 */
const DecimalBox = ({ value,len=4, plen=12, addonBefore, addonAfter, round, largeSymbol,noThousand,block,className,valuePop,textClass }) => {

    const convertedValue = useMemo(() => {

        if (!validate.isUsableNumber(value) || math.eq(value,0)) {
            return value
        }

        const valueStr = value?.toString() || '';
        
        // 处理大位数 level 1
        let amountObj = largeSymbol ? math.toLargeSymbol(valueStr) : { label:'', value: valueStr };
        
        // 处理小数位 level 2 , return number || < xxxxx.1
        let amount = toMinFixed(amountObj.value, len, round) 

        // 处理千分位 level 3
        amount = noThousand ? amount : math.toThousand(amount)

        return amount + amountObj.label

    },[value,len])


    return (
        <DecimalWrap block={block} className={className}>
            { addonBefore }
            <span className={textClass}>{convertedValue}</span>
            { addonAfter }
        </DecimalWrap>
    )
}

export default DecimalBox;



function DecimalWrap({block,className,children}){
    return block
    ?   <div className={`flex items-center ${className||''}`}>
            {children}
        </div>
    :   children
}


function toMinFixed(value,len, round){
    const minDec = math.pow(10,len * -1)
    if(math.lt(value,minDec)) return '<'+minDec;
    return math.toFixed(value, len, round);
}





