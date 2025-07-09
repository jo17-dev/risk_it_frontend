import { createTheme, type Theme } from "@mui/material";
import type { NestedTable } from "./types";

// this is a file for theme related consts
export const themeKeyInLocalStorage = "selectedTheme";

export const goldLightTheme = createTheme({
    palette:{
        mode: "light",
        primary: {
            main: "#FFD700"
        }
    }
});

export const goldDarkTheme = createTheme({
    palette:{
        mode: "dark",
        primary: {
            main: "#FFD700"
        }
    }
});

export const blueDarkTheme = createTheme({
    palette:{
        mode: "dark"
    }
});


export const blueLightTheme = createTheme({
    palette:{
        mode: "light"
    }
});

export const themeInstances: NestedTable<Theme> = {
    blue: {
        light: blueLightTheme,
        dark: blueDarkTheme
    },
    gold: {
        light: goldLightTheme,
        dark: goldDarkTheme
    } 
};