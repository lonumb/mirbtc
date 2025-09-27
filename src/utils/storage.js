
const storage = {

    /*
     * @describe Reconstructing localStorage Methods
     * @param String [key]
     * @param String [value]
     * return String
     */
	storage(key,value){
        if(arguments.length===0){
            new Error('11111');
        }
        if(arguments.length===1){
            return localStorage.getItem(key);
        }
        if(typeof value==='string' && value.length===0){
            return localStorage.removeItem(key);
        }
        return localStorage.setItem(key, value);

    },

    /*
     * @describe Access "json" object" in localStorage
     * @param String [key]
     * @param String [value]
     * return String
     */
    storageJson(key,value){
        if(arguments.length===1){
            let info = JSON.parse(localStorage.getItem(key));
            return info || null;
        }

        if(typeof value === 'string' && value === ''){
            return localStorage.removeItem(key);
		}

        if(typeof value === 'object'){
            return localStorage.setItem(key,JSON.stringify(value));
        }
    },

    /*
     * @describe Reconstructing sessionStorage Methods
     * @param String [key]
     * @param String [value]
     * return String
     */
    session(key,value){
        if(arguments.length===1){
            return sessionStorage.getItem(key);
        }
        if(typeof value==='string' && value.length===0){
			return sessionStorage.removeItem(key);
		}
        return sessionStorage.setItem(key, value);

    },

    /*
     * @describe Access "json" object" in sessionStorage
     * @param String [key]
     * @param String [value]
     * return String
     */
    sessionJson(key,value){

        if(arguments.length===1){
            let info = JSON.parse(sessionStorage.getItem(key));
            return info || null;
        }

        if(typeof value === 'string' && value === ''){
            return sessionStorage.removeItem(key);
		}

        if(typeof value === 'object'){
            return sessionStorage.setItem(key,JSON.stringify(value));
        }
    },


}




export default storage;
