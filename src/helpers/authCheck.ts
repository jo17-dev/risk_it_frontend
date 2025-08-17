import { cookieNames } from "./common";
import { getCookie } from "./cookieManagement";

/**
 * This function helps to automaticlty 
 * validate user's auth status an basic behaviour 
 * like redirecting to the login page
 * @returns {User}
 */
const authCheck = ()=>{
    console.log(getCookie(cookieNames.user_datas))
    const trahsUserDatas = getCookie(cookieNames.user_datas);
    if(trahsUserDatas != undefined){

        const userDatas = JSON.parse(trahsUserDatas);

        return {
            id: userDatas._id,
            email: userDatas.email,
            createdAt: new Date(userDatas.createdAt as string),
            updatedAt: new Date(userDatas.updatedAt as string),
            fullName: userDatas.fullname
        }
    }else{
        return undefined;
    }
}

export default authCheck;