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
        sidebaritem: {
            color: theme.palette.common.white   
        }
    };
    return (
        <Stack direction={"row"} gap={5} justifyContent={"flex-end"} sx={styles.container}>
            <Button sx={styles.sidebaritem} >Disconnect</Button>
            <Link to={"/dashboard/my_account"} >
                <Button sx={styles.sidebaritem} >My Profile</Button>
            </Link>
            <MenuListComposition sx={styles.sidebaritem} />
        </Stack>
    )
}

export default Header;