import { Button, Stack, useTheme} from "@mui/material";
import MenuListComposition from "../../components/buttons/MenuListComposition";
import { Link } from "react-router-dom";
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import LogoutIcon from '@mui/icons-material/Logout';

const Header = ()=>{
    const theme = useTheme();
    const styles = {
        container: {
            alignItems: "center",
            height: "3rem",
            width: "100vw",
            paddingRight: "2rem",
            backgroundColor: theme.palette.primary.main
        },
        sidebaritem: {
            color: theme.palette.common.white,
            textTransform: "capitalize"
        }
    };
    return (
        <Stack direction={"row"} gap={5} justifyContent={"flex-end"} sx={styles.container}>
            <Link to={"/dashboard/my_account"} >
                <Button sx={styles.sidebaritem} > <AccountBoxIcon />My Profile</Button>
            </Link>
            <MenuListComposition sx={styles.sidebaritem} />
            <Button sx={styles.sidebaritem} > <LogoutIcon /> Logout </Button>
        </Stack>
    )
}

export default Header;