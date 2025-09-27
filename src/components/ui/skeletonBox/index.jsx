import React, { useMemo } from 'react'
import { useSelector } from 'react-redux';
import './index.scss'

/**
 * --mode 1:set list of your skeleton height & widht
 * @param {list} props <String> list of your skeleton height
 * @param {listWidth} props <String> list of your skeleton width
 * example:
 * +-----------------------------+
 * |============ 10*12           |
 * |====   10*4                  |
 * |=========  10*9              |
 * +-----------------------------+
 *  list:'10.10.10'
 *  listWidth:'12.4.9'
 *
 * --mode 2:skeleton bars default use same size(height,width)， only set the number
 * @param {num} props <String|Number> default:2,number of your skeleton bars
 * @param {width} props <String|Number> default:100%,width of your skeleton bars
 * @param {height} props <String|Number> default:40px,height of your skeleton bars
 * example:
 * +-----------------------------+
 * |====================== 10*23 |
 * |====================== 10*23 |
 * |====================== 10*23 |
 * +-----------------------------+
 *  num:3
 *  width:23
 *  hieght:10
 *
 * other options:
 * @param {gap} props <String|Number> default:12px,gap between your skeleton bars
 * @param {center} props <Boolean> placement center
 * @param {row} props <Boolean> default:false,place direction row or cloumn
 * @param {style} props <Object> style object of the parent box of your skeleton bars
 * @param {itemStyle} props <Object> style object of all skeleton bars
 */

export default function SkeletonBox({ className, list, listWidth, gap, num = 2, width, height, style = {}, itemStyle = {}, center, row = false }) {

    const { performance } = useSelector((state) => state);

    const List = useMemo(() => {
        return processList(list)
    }, [list])

    const ListWidth = useMemo(() => {
        return processList(listWidth, {
            from: '0',
            to: '100%'
        })
    }, [listWidth])

    return (
        <div className={`skeleton-box ${className} ${center ? 'sk-center' : ''} ${performance.isHighPerformance ? '' : 'low-performance'}`}
            style={{ gap: gap, flexDirection: row ? "row" : "column", ...style }}>
            {(List || new Array(parseInt(num)).fill('auto')).map((item, index) => <div key={item + index} className="skeleton-item" style={{
                height: item == 'auto' ? (height ? height : 'auto') : item,
                flex: item == 'auto' ? '1' : '0 1 auto',
                width: ListWidth ? ListWidth[index] : width,
                ...itemStyle
            }}>
            </div>)}

        </div>
    )
}



function addPx(str) {
    return /^\d+$/.test(str) ? `${str}px` : str
}

function processList(list, def = {
    from: '0',
    to: '100%'
}) {
    if (!list) return false
    try {
        let res = []
        if (typeof list == "string") res = list.split('.')
        if (Array.isArray(list)) res = list
        return res.map(item => {
            if (item === def.from) return def.to
            return addPx(item)
        })
    }
    catch {
        return false
    }


}
