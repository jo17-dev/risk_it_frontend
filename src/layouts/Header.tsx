import { Button, createTheme, FormControl, InputLabel, MenuItem, Select, Stack, ThemeProvider, Typography} from "@mui/material";
import { useContext, useState, type ChangeEvent } from "react";
import { NavLink } from "react-router-dom";
import MenuListComposition from "../components/buttons/MenuListComposition";
import { CustomThemeContext } from "../contexts/CustomThemeContext";

const Header = ({})=>{
    const whereWeAre = window.location.pathname; // the pathname of the app



    const {currentTheme} = useContext(CustomThemeContext);

    const styles = {
        img:{
            width: "6rem"
        },
        headerText: {
            marginInline: "auto"
        },
        headerContainer: {
            paddingInline: "20%",
            marginTop: "1rem"
        }
    }

    return(

        <Stack direction={"row"} spacing={"auto"} sx={styles.headerContainer} >
            <img src={window.location.origin+"/risk_it_logo.svg"} style={styles.img} />
            <NavLink to={"/#features"} ><Button variant="text" > Features</Button></NavLink> 
            <NavLink to={"/"} ><Button variant="text" > Home</Button></NavLink> 
            <NavLink to={"/#faq"} ><Button variant="text" > Help</Button></NavLink>
            <NavLink to={whereWeAre == "/log-in" ? "/sign-up" : "/log-in"} >
                <Button variant="outlined" > {whereWeAre == "/log-in" ? "Sign up" : "Log in"} </Button>
            </NavLink>
            <MenuListComposition />
        </Stack>
    )
}

export default Header;