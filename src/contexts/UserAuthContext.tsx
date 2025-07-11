import { createContext } from 'react';
import type { User } from '../helpers/types';

export const UserAuthContext = createContext
<
    {
        user: (User | undefined), 
        setUser: (React.Dispatch<React.SetStateAction<User | undefined>
        >) | (()=>void)
    }
>({user: undefined , setUser: ()=>{} });