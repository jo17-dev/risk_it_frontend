import { Button, Stack, useTheme} from "@mui/material";
import { NavLink } from "react-router-dom";
import MenuListComposition from "../components/buttons/MenuListComposition";

const Header = ({})=>{
    const whereWeAre = window.location.pathname; // the pathname of the app

    const theme = useTheme();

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
        },
        sidebaritem:{
            color: theme.palette.common.white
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