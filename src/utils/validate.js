
const sciFilter = (num) => {
    let precision = 0
    if(num.toString().toLowerCase().indexOf('e')===-1){
        return num
    }

    precision = num.toString().toLowerCase().split('e').pop()
    if(precision.indexOf('-')>-1){
        precision=precision.replace(/[^\d]/g, "")
    }else{
        precision=0
    }
    return Number(num).toFixed(precision)
}
const validate = {

    /*
     * @describe check for valid contract address
     * @param String [addr]
     * @param Number [len]
     * return Boolean
     */
    isContractAddr(addr,len=42){
        if(!addr || addr.length!==42) return false;
        const regAddr = /^0x[a-f\d]{40}$/i
        return regAddr.test(addr);
    },

    /*
     * @describe check for valid numerical value
     * @param Number [n]
     * @param String [type]
     * return Boolean
     */
    isNumber(num,type='float'){
        const valueType = typeof num;
        if(
            num===''
            || valueType==='undefined'
            || valueType==='object'
            || valueType==='function'
        ) return false;
        num = sciFilter(num)
        const regInt = /^([\-|\+]?[1-9]\d{0,90}|[\-|\+]?0)$/;
        const regFloat = /^([\-|\+]?[1-9]\d{0,90}|[\-|\+]?0)(\.\d+)?$/;
        return type === 'float' ? regFloat.test(num) : regInt.test(num);
    },
    isAllNumber(){
        let flag = true
        for(let i in arguments){
            if(!this.isNumber(arguments[sciFilter(i)])){
                flag = false
            }
        }

        return flag
    },

    isNegative(num){
        const valueType = typeof num;
        if(
            num===''
            || valueType==='undefined'
            || valueType==='object'
            || valueType==='function'
        ) return false;
        num = sciFilter(num)
        return num<0 ? true : false
    },

    isUsableNumber(num){
        const valueType = typeof num;
        if(
            num===''
            || valueType=== null
            || valueType==='undefined'
            || valueType==='object'
            || valueType==='function'
        ) return false;

        const reg = /^([\-|\+]?[1-9]\d{0,30}|[\-|\+]?0)(\.\d+)?$/
        return reg.test(num);
    },

    isUsableInput(n,dec=18){
        if(n===undefined || n==='') return false;
        const reg = new RegExp("^([1-9]\\d{0,18}|0)(\\.|\\.\\d{1,"+dec+"})?$");
        return reg.test(n);
    },

    /*
     * @describe check for valid images file
     * @param Number [n]
     * @param String [type]
     * return Boolean
     */
    isImage(minetype){
        if(minetype===undefined || minetype==='') return false;
        const regInt = /^[0-9]\d{0,}$/;
        const regFloat = /(^[0-9]\d{0,}$)|(^[0-9]\d{0,}\.[0-9]{1,}$)/;
        // return type === 'float' ? regFloat.test(n) : regInt.test(n);
    },

    /**
     * @describe * check for valid specified extension
     * @param String [filename]
     * @param Array [supportExt]
     * return Boolean/String
     */
    isSupportFileExt(filename,supportExt){
        if(!filename || filename.length < 2) return false;

        let arr = filename.split('.');
        if(arr.length<2) return false;
        let ext = arr[arr.length-1].toLowerCase()

        if( !supportExt.includes(ext) ){
            return false;
        }
        return ext;
    },


    /**
     * @describe * check for valid specified extension
     * @param String [filename]
     * @param Array [supportExt]
     * return Boolean/String
     */
    isSupportFileExtNew(filename,supportExt){
        let src = filename
        if(!src || src.length < 2) return false;
        const regex = /^(http|https|ftp|ftps|file|data):\/\//;
        if(regex.test(src)){
            let url = new URL(src);
            src = url.pathname
        }
        let arr = src.split('.');
        // if(arr.length<2) return false;
        let ext = arr[arr.length-1].toLowerCase()
        if( !supportExt.includes(ext) ){
            return regex.test(filename)?'html':false;
        }
        return ext;
    },


    /**
     * @describe * check for valid email
     * @param String [str]
     * return Boolean/String
     */
    isEmail(str){
        let reg = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return reg.test(str)
    },

    /**
     * @describe * check for valid password
     * @param String [str]
     * return Boolean/String
     */
    isPwd(str){
        const reg = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^]{8,16}$/
        return reg.test(str)
    },


    isPc () {
        if ((navigator.userAgent.match(/(iPhone|iPod|Android|ios|iOS|iPad|Backerry|WebOS|Symbian|Windows Phone|Phone)/i))) {
            return false
        }else{
            return true
        }
    },

    detectMobileOS() {
        const userAgent = navigator.userAgent
        
        // iOS设备检测（包含iPhone/iPad/iPod）
        if (/iPad|iPhone|iPod/.test(userAgent) || 
            (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
            return 'ios';
        }
        
        // Android设备检测
        if (/android/i.test(userAgent)) {
            return 'android';
        }
        
        // 其他设备
        return 'other';
    },

    /**
     * WebView环境专用设备OS检测
     * @returns {'ios'|'android'|'other'} 设备类型标识
     */
    detectOS() {
        const ua = navigator.userAgent.toLowerCase();
        
        // iOS检测（覆盖Safari/WebView/微信等场景）
        if (/iphone|ipad|ipod/.test(ua) || 
            (/macintosh/.test(ua) && navigator.maxTouchPoints > 1) ||
            (ua.includes('applewebkit') && ua.includes('mobile'))) {
            return 'ios';
        }
        
        // Android检测（覆盖原生浏览器/WebView/微信等场景）
        if (/android/.test(ua) || 
            ua.includes('wv') || 
            ua.includes('webview') ||
            ua.includes('micromessenger') && /mobile/.test(ua)) {
            return 'android';
        }
        
        return 'other';
    }




}

export default validate;

