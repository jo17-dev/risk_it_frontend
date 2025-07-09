import { useEffect, useState } from "react"
import { CustomThemeContext } from "../../contexts/CustomThemeContext";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { type Theme } from "@mui/material";



const themeKeyInLocalStorage = "selectedTheme";

const goldLightTheme = createTheme({
    palette:{
        mode: "light",
        primary: {
            main: "#FFD700"
        }
    }
});

const goldDarkTheme = createTheme({
    palette:{
        mode: "dark",
        primary: {
            main: "#FFD700"
        }
    }
});

const blueDarkTheme = createTheme({
    palette:{
        mode: "dark"
    }
});


const blueLightTheme = createTheme({
    palette:{
        mode: "light"
    }
});

type NestedTable<T> = { [key: string]: { [key:string] : T } };



const themeInstances: NestedTable<Theme> = {
    blue: {
        light: blueLightTheme,
        dark: blueDarkTheme
    },
    gold: {
        light: goldLightTheme,
        dark: goldDarkTheme
    } 
};

const getInitialTheme = ()=>{


    const isDefaultThemePresent = localStorage.getItem(themeKeyInLocalStorage) != null;


    if(isDefaultThemePresent){
        return JSON.parse(localStorage.getItem(themeKeyInLocalStorage) as string);
    }else{
        const isDarkTheme =  (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);

        const initialTheme = {
            color : "blue",
            mode: isDarkTheme ? "dark" : "light"
        };

        localStorage.setItem(themeKeyInLocalStorage, JSON.stringify(initialTheme));

        return initialTheme;
    }
}


const CustomThemeProvider = ({children}: {children: React.ReactNode})=>{

    // console.log(JSON.parse(localStorage.getItem("themeSelected") || "{}") ==  );

    const [currentTheme, setCurrentTheme] = useState<{color:string, mode:string}>(getInitialTheme); // This the hook that the user update to change the realTheme

    const [theme, setTheme] = useState(createTheme({ // This is the real theme, parsed with what the user really want
        palette: {
          mode:"dark"
        },
    }));

    useEffect(()=>{
        try{
            setTheme(
                themeInstances[currentTheme.color][currentTheme.mode]
            );
            localStorage.setItem(themeKeyInLocalStorage, JSON.stringify(currentTheme));
        }catch(err){
            console.warn("Erreure liée au theme")
            console.error(err);
        }
    }, [currentTheme]);


    return (
        <>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <CustomThemeContext.Provider value={{currentTheme, setCurrentTheme}}>
                    {children}
                </CustomThemeContext.Provider>
            </ThemeProvider>
        </>
    );
}

export default CustomThemeProvider;