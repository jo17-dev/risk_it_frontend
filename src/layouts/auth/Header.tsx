import { Button, Stack, Typography, useTheme} from "@mui/material";
import MenuListComposition from "../../components/buttons/MenuListComposition";
import { Link } from "react-router-dom";
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import LogoutIcon from '@mui/icons-material/Logout';
import { whiteCompleteLogoPath } from "../../helpers/common";
import InsightsIcon from '@mui/icons-material/Insights';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import DropDown from "../../components/buttons/DropDown";
import CopyAllIcon from '@mui/icons-material/CopyAll';

const Header = ()=>{
    const theme = useTheme();
    const styles = {
        topContainer: {
            height: "3rem",
            width: "100vw",
            paddingRight: "2rem",
            backgroundColor: theme.palette.primary.main,
        },
        container: {
            alignItems: "center",
            justifyContent: "center"
        },
        sidebaritem: {
            color: theme.palette.common.white,
            textTransform: "capitalize"
        },
        img:{
            width: "6rem"
        },
        icon: {
            paddingRight: "0.2rem"
        }
    };
    return (
        <Stack sx={styles.topContainer} direction={"row"}>

            <img src={whiteCompleteLogoPath} style={styles.img} />

            <Stack sx={{ ...styles.container, marginLeft: "2rem" }} >
                <Stack direction={"row"} gap={5} justifyContent={"flex-start"} >
                    <Link to={"/dashboard"} >
                        <Button sx={styles.sidebaritem} > <InsightsIcon sx={styles.icon} /> Dashboard</Button>
                    </Link>
                    <Link to={"/dashboard/providers"} >
                        <Button sx={styles.sidebaritem} > <CurrencyExchangeIcon sx={styles.icon} /> Providers</Button>
                    </Link>
                    <Link to={"/dashboard/trading_agents"} >
                        <Button sx={styles.sidebaritem} > <InsightsIcon sx={styles.icon} /> Trading Agents </Button>
                    </Link>
                    <Link to={"/dashboard/trades"} >
                        <Button sx={styles.sidebaritem} > <InsightsIcon sx={styles.icon} /> Copy trades </Button>
                    </Link>
                    <DropDown
                        sx={styles.sidebaritem}
                        title={ <><CopyAllIcon /><Typography sx={styles.sidebaritem} > Copy trades</Typography> </>}
                        items={[]}
                    />
                </Stack>
            </Stack>

            <Stack sx={{...styles.container, marginLeft: "auto"}} direction={"row"} gap={5}>
                <Link to={"/dashboard/my_account"} >
                    <Button sx={styles.sidebaritem} > <AccountBoxIcon />My Profile</Button>
                </Link>
                <MenuListComposition sx={styles.sidebaritem} />
                <Button sx={styles.sidebaritem} > <LogoutIcon /> Logout </Button>
                    <Link to={"/dashboard/trades"} >
                        <Button sx={styles.sidebaritem} > <HelpOutlineIcon sx={styles.icon} /> Help </Button>
                    </Link>
            </Stack>
        </Stack>
    )
}

export default Header;