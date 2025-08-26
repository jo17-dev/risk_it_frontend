import { Collapse, Divider, ListItemButton, ListItemIcon, ListItemText, Stack, useTheme } from "@mui/material";
import {whiteCompleteLogoPath } from "../helpers/common";
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import InsightsIcon from '@mui/icons-material/Insights';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CopyAllIcon from '@mui/icons-material/CopyAll';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import CandlestickChartIcon from '@mui/icons-material/CandlestickChart';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import ConnectWithoutContactIcon from '@mui/icons-material/ConnectWithoutContact';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import QuizIcon from '@mui/icons-material/Quiz';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import StorefrontIcon from '@mui/icons-material/Storefront';
import ViewListIcon from '@mui/icons-material/ViewList';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import { useState } from "react";
import SideBarItem from "../components/buttons/SideBarItem";
import AddIcon from '@mui/icons-material/Add';

const SideBar = ()=>{
    const theme = useTheme();

    const [signalOpen, setSignalOpen] = useState(false);
    const [copyTradesOpen, setCopyTradesOpen] = useState(false);
    const [providersOpen, setProvidersOpen] = useState(false);
    const [isTradersAgentOpen, setIsTradersAgentOpen] = useState(false);

    const styles = {
        mainContainer: {
            width: '15rem',
            backgroundColor: theme.palette.primary.main,
            minHeight: '100vh'
        },
        mainLogo: {
            padding: '1rem',
            paddingBottom: '0',
        },
        sidebaritem: {
            color: theme.palette.common.white
        }
    }


    return (
        <Stack spacing={5} sx={styles.mainContainer}>
            <img src={whiteCompleteLogoPath} style={styles.mainLogo} />
            <List>
                <ListItem disablePadding >
                    <SideBarItem sx={styles.sidebaritem} title="Overlook your automated trading workflow here" to="/dashboard">
                        <ListItemIcon sx={styles.sidebaritem}>
                            <InsightsIcon />
                        </ListItemIcon>
                        <ListItemText primary="Dashboard" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton onClick={()=>{setCopyTradesOpen(!copyTradesOpen)}}>
                        <ListItemIcon sx={styles.sidebaritem} >
                            <CopyAllIcon />
                        </ListItemIcon>
                        <ListItemText sx={styles.sidebaritem} primary="Copy trades" />
                        {copyTradesOpen ? <ExpandLessIcon sx={styles.sidebaritem} /> : <ExpandMoreIcon sx={styles.sidebaritem} />}
                    </ListItemButton>
                </ListItem>
                <Collapse in={copyTradesOpen} unmountOnExit>
                        <List sx={{paddingLeft: "1.4rem"}} component="div" disablePadding>
                            <ListItem title="View your ongoing trades here" disablePadding>
                                <SideBarItem sx={styles.sidebaritem} to="/dashboard/trades/currents">
                                    <ListItemIcon sx={styles.sidebaritem} >
                                        <PendingActionsIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText sx={styles.sidebaritem} primary="Current trades" />
                                </SideBarItem>
                            </ListItem>
                            <ListItem disablePadding title="View you trade history done from here">
                                <SideBarItem sx={styles.sidebaritem} to="/dashboard/trades">
                                    <ListItemIcon sx={styles.sidebaritem} >
                                        <PendingActionsIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText  primary="Trades history" />
                                </SideBarItem>
                            </ListItem>
                        </List>
                </Collapse>
                <ListItem disablePadding>
                    <ListItemButton onClick={()=>{setProvidersOpen(!providersOpen)}}>
                        <ListItemIcon sx={styles.sidebaritem} >
                            <CurrencyExchangeIcon />
                        </ListItemIcon>
                        <ListItemText sx={styles.sidebaritem} primary="Providers" />
                        {providersOpen ? <ExpandLessIcon  sx={styles.sidebaritem} /> : <ExpandMoreIcon sx={styles.sidebaritem} />}
                    </ListItemButton>
                </ListItem>
                <Collapse in={providersOpen} unmountOnExit>
                        <List sx={{paddingLeft: "1.4rem"}} component="div" disablePadding>
                            <ListItem disablePadding title="View your personals & subscribed signals providers here">
                                <SideBarItem sx={styles.sidebaritem} to="/dashboard/providers">
                                    <ListItemIcon sx={styles.sidebaritem} >
                                        <ViewListIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="My providers" />
                                </SideBarItem>
                            </ListItem>
                            <ListItem disablePadding title="Add a new provider">
                                <SideBarItem sx={styles.sidebaritem} to="/dashboard/providers/add">
                                    <ListItemIcon sx={styles.sidebaritem} >
                                        <AddIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="Add a provider" />
                                </SideBarItem>
                            </ListItem>
                            <ListItem disablePadding title="subscribe to an existing provider">
                                <SideBarItem sx={styles.sidebaritem} to={"/dashboard/providers/market"} >
                                    <ListItemIcon sx={styles.sidebaritem} >
                                        <StorefrontIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="Providers market" />
                                </SideBarItem>
                            </ListItem>
                        </List>
                </Collapse>
                <ListItem disablePadding>
                    <ListItemButton onClick={()=>{setIsTradersAgentOpen(!isTradersAgentOpen)}}>
                        <ListItemIcon >
                            <AccountBalanceWalletIcon sx={styles.sidebaritem} />
                        </ListItemIcon>
                        <ListItemText sx={styles.sidebaritem} primary="Trading agents" />
                        {isTradersAgentOpen ? <ExpandLessIcon sx={styles.sidebaritem} /> : <ExpandMoreIcon sx={styles.sidebaritem} />}
                    </ListItemButton>
                </ListItem>
                <Collapse in={isTradersAgentOpen} unmountOnExit>
                        <List sx={{paddingLeft: "1.4rem"}} component="div" disablePadding>
                            <ListItem title="View a list of your traders agents here" disablePadding>
                                <SideBarItem sx={styles.sidebaritem} to="/dashboard/trading_agents">
                                    <ListItemIcon sx={styles.sidebaritem} >
                                        <PendingActionsIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="list trading agents" />
                                </SideBarItem>
                            </ListItem>
                            <ListItem disablePadding title="Add a trading agent here">
                                <SideBarItem sx={styles.sidebaritem} to="/dashboard/trading_agents/add">
                                    <ListItemIcon sx={styles.sidebaritem} >
                                        <AddIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText  primary="Add" />
                                </SideBarItem>
                            </ListItem>
                        </List>
                </Collapse>
                <ListItem disablePadding onClick={()=>{setSignalOpen(!signalOpen)}}>
                    <ListItemButton>
                        <ListItemIcon sx={styles.sidebaritem} >
                            <CandlestickChartIcon />
                        </ListItemIcon>
                        <ListItemText sx={styles.sidebaritem} primary="Signals" />
                        {signalOpen ? <ExpandLessIcon sx={styles.sidebaritem} /> : <ExpandMoreIcon sx={styles.sidebaritem} />}
                    </ListItemButton>
                </ListItem>                
                <Collapse in={signalOpen} unmountOnExit>
                        <List sx={{paddingLeft: "1.4rem"}} component="div" disablePadding>
                            <ListItem disablePadding>
                                <SideBarItem sx={styles.sidebaritem} to="/dashboard/signals">
                                    <ListItemIcon sx={styles.sidebaritem} >
                                        <ViewListIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="My signals" />
                                </SideBarItem>
                            </ListItem>
                        </List>
                </Collapse>                    
            </List>
            <Divider />
            <List>
                <ListItem disablePadding >
                    <SideBarItem sx={styles.sidebaritem} to="/dashboard/pricing">
                        <ListItemIcon sx={styles.sidebaritem}  >
                            <RequestQuoteIcon />
                        </ListItemIcon>
                        <ListItemText primary="Pricing" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding>
                    <SideBarItem sx={styles.sidebaritem} to={"/dashboard/my_account"} >
                        <ListItemIcon sx={styles.sidebaritem} >
                            <AccountBoxIcon />
                        </ListItemIcon>
                        <ListItemText primary="My Profile" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding>
                    <SideBarItem sx={styles.sidebaritem} to={"/dashboard/faq"} >
                        <ListItemIcon sx={styles.sidebaritem} >
                            <QuizIcon />
                        </ListItemIcon>
                        <ListItemText primary="FAQ" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding>
                    <SideBarItem sx={styles.sidebaritem} to={"/dashboard/live_help"} >
                        <ListItemIcon sx={styles.sidebaritem} >
                            <ConnectWithoutContactIcon />
                        </ListItemIcon>
                        <ListItemText primary="Live Help" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding >
                    <SideBarItem sx={styles.sidebaritem} to={"/dashboard/contact"} >
                        <ListItemIcon sx={styles.sidebaritem} >
                            <ContactMailIcon />
                        </ListItemIcon>
                        <ListItemText primary="Contact us" />
                    </SideBarItem>
                </ListItem>
            </List>
        </Stack>
        
    )
}

export default SideBar;