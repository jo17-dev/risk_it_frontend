import {useState } from "react";
import { UserAuthContext } from "../contexts/UserAuthContext";
import type { User } from "../helpers/types";


const UserAuthProvider = ({children}: {children: React.ReactNode})=>{

    const [userDatas, setUserDatas] = useState<User | undefined> (undefined);


    return(
        <UserAuthContext.Provider value={{user: userDatas, setUser: setUserDatas}}>
            {children}
        </UserAuthContext.Provider>
    )
}

export default UserAuthProvider;