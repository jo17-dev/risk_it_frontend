import { Button, Stack, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

const Header = ()=>{

    const styles = {
        img:{
            width: "6rem"
        },
        headerText: {
            marginInline: "auto"
        },
        headerContainer: {
            paddingInline: "20%"
        }
    }

    return(
        <Stack direction={"row"} spacing={"auto"} sx={styles.headerContainer} >
            <img src={window.location.href+"/risk_it_logo.svg"} style={styles.img} />
            <NavLink to={"/#features"} ><Button variant="text" > Features</Button></NavLink> 
            <NavLink to={"/"} ><Button variant="text" > Home</Button></NavLink> 
            <NavLink to={"/#faq"} ><Button variant="text" > Help</Button></NavLink>
            <NavLink to={"/dashboard"} ><Button variant="outlined" > Sign up</Button></NavLink> 
        </Stack>
    )
}

export default Header;