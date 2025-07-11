import { Button, Stack, useTheme} from "@mui/material";
import MenuListComposition from "../../components/buttons/MenuListComposition";
import { Link } from "react-router-dom";

const Header = ()=>{
    const theme = useTheme();
    const styles = {
        container: {
            alignItems: "center",
            height: "3rem",
            width: "calc(100vw - 240px)",
            paddingRight: "2rem",
            backgroundColor: theme.palette.primary.main
        },

    };
    return (
        <Stack direction={"row"} gap={5} justifyContent={"flex-end"} sx={styles.container}>
            <Button sx={{color: theme.palette.text.primary}} >Disconnect</Button>
            <Link to={"/dashboard/my_account"} >
                <Button sx={{color: theme.palette.text.primary}}>My Profile</Button>
            </Link>
            <MenuListComposition sx={{color: theme.palette.text.primary}} />
        </Stack>
    )
}

export default Header;