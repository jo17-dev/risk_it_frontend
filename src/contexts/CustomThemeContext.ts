// ThemeContext.js
import { createContext } from 'react';

export const CustomThemeContext = createContext
<
    {
        currentTheme: ({color:string, mode:string} | undefined), 
        setCurrentTheme: (React.Dispatch<React.SetStateAction<
            {
                color: string;
                mode: string;
            }>
        >) | (()=>void)
    }
>({currentTheme: undefined , setCurrentTheme: ()=>{} });
