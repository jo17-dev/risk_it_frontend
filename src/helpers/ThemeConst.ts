import { createTheme, type Theme } from "@mui/material";
import type { NestedTable } from "./types";

// this is a file for theme related consts
export const themeKeyInLocalStorage = "selectedTheme";

export const goldLightTheme = createTheme({
    palette:{
        mode: "light",
        primary: {
            main: "#e89f20"
        }
    }
});

export const goldDarkTheme = createTheme({
    palette:{
        mode: "dark",
        primary: {
            main: "#b56605"
        }
    }
});

export const blueDarkTheme = createTheme({
    palette:{
        mode: "dark",
        primary: {
            main: "#465EAC"
        }
    }
});


export const blueLightTheme = createTheme({
    palette:{
        mode: "light",
        primary: {
            main: "#2F55D4"
        }
    }
});


export const redLightTheme = createTheme({
    palette:{
        mode: "light",
        primary: {
            main: "#d60909"
        }
    }
});


export const redDarkTheme = createTheme({
    palette:{
        mode: "dark",
        primary: {
            main: "#730505"
        }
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
    },
    red: {
        light: redLightTheme,
        dark: redDarkTheme
    }
};