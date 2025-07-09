import { useEffect, useState } from "react"
import { CustomThemeContext } from "../../contexts/CustomThemeContext";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { type Theme } from "@mui/material";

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


const CustomThemeProvider = ({children}: {children: React.ReactNode})=>{

    const [currentTheme, setCurrentTheme] = useState<{color:string, mode:string}>({
        color:"blue",
        mode: "light"
    });



    const [theme, setTheme] = useState(createTheme({
        palette: {
          mode:"dark"
        },
    }));


    useEffect(()=>{
        try{
            setTheme(
                themeInstances[currentTheme.color][currentTheme.mode]
            );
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