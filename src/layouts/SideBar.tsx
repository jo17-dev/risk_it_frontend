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
        }
    }


    return (
        <Stack spacing={5} sx={styles.mainContainer}>
            <img src={whiteCompleteLogoPath} style={styles.mainLogo} />
            <List>
                <ListItem disablePadding >
                    <SideBarItem title="Overlook your automated trading workflow here" to="/dashboard">
                        <ListItemIcon >
                            <InsightsIcon />
                        </ListItemIcon>
                        <ListItemText primary="Dashboard" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton onClick={()=>{setCopyTradesOpen(!copyTradesOpen)}}>
                        <ListItemIcon>
                            <CopyAllIcon />
                        </ListItemIcon>
                        <ListItemText primary="Copy trades" />
                        {copyTradesOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </ListItemButton>
                </ListItem>
                <Collapse in={copyTradesOpen} unmountOnExit>
                        <List sx={{paddingLeft: "1.4rem"}} component="div" disablePadding>
                            <ListItem title="View your ongoing trades here" disablePadding>
                                <SideBarItem to="/dashboard/trades/currents">
                                    <ListItemIcon>
                                        <PendingActionsIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="Current trades" />
                                </SideBarItem>
                            </ListItem>
                            <ListItem disablePadding title="View you trade history done from here">
                                <SideBarItem to="/dashboard/trades">
                                    <ListItemIcon>
                                        <PendingActionsIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText  primary="Trades history" />
                                </SideBarItem>
                            </ListItem>
                        </List>
                </Collapse>
                <ListItem disablePadding>
                    <ListItemButton onClick={()=>{setProvidersOpen(!providersOpen)}}>
                        <ListItemIcon>
                            <CurrencyExchangeIcon />
                        </ListItemIcon>
                        <ListItemText primary="Providers" />
                        {providersOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </ListItemButton>
                </ListItem>
                <Collapse in={providersOpen} unmountOnExit>
                        <List sx={{paddingLeft: "1.4rem"}} component="div" disablePadding>
                            <ListItem disablePadding title="View your personals & subscribed signals providers here">
                                <SideBarItem to="/dashboard/providers">
                                    <ListItemIcon>
                                        <ViewListIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="My providers" />
                                </SideBarItem>
                            </ListItem>
                            <ListItem disablePadding title="Add a new provider">
                                <SideBarItem to="/dashboard/providers/add">
                                    <ListItemIcon>
                                        <AddIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="Add a provider" />
                                </SideBarItem>
                            </ListItem>
                            <ListItem disablePadding title="subscribe to an existing provider">
                                <SideBarItem to={"/dashboard/providers/market"} >
                                    <ListItemIcon>
                                        <StorefrontIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="Providers market" />
                                </SideBarItem>
                            </ListItem>
                        </List>
                </Collapse>
                <ListItem disablePadding>
                    <ListItemButton onClick={()=>{setIsTradersAgentOpen(!isTradersAgentOpen)}}>
                        <ListItemIcon>
                            <AccountBalanceWalletIcon />
                        </ListItemIcon>
                        <ListItemText primary="Trading agents" />
                        {isTradersAgentOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </ListItemButton>
                </ListItem>
                <Collapse in={isTradersAgentOpen} unmountOnExit>
                        <List sx={{paddingLeft: "1.4rem"}} component="div" disablePadding>
                            <ListItem title="View a list of your traders agents here" disablePadding>
                                <SideBarItem to="/dashboard/trading_agents">
                                    <ListItemIcon>
                                        <PendingActionsIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="list trading agents" />
                                </SideBarItem>
                            </ListItem>
                            <ListItem disablePadding title="Add a trading agent here">
                                <SideBarItem to="/dashboard/trading_agents/add">
                                    <ListItemIcon>
                                        <AddIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText  primary="Add" />
                                </SideBarItem>
                            </ListItem>
                        </List>
                </Collapse>
                <ListItem disablePadding onClick={()=>{setSignalOpen(!signalOpen)}}>
                    <ListItemButton>
                        <ListItemIcon>
                            <CandlestickChartIcon />
                        </ListItemIcon>
                        <ListItemText primary="Signals" />
                        {signalOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </ListItemButton>
                </ListItem>                
                <Collapse in={signalOpen} unmountOnExit>
                        <List sx={{paddingLeft: "1.4rem"}} component="div" disablePadding>
                            <ListItem disablePadding>
                                <SideBarItem to="/dashboard/signals">
                                    <ListItemIcon>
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
                    <SideBarItem to="/dashboard/pricing">
                        <ListItemIcon >
                            <RequestQuoteIcon />
                        </ListItemIcon>
                        <ListItemText primary="Pricing" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding>
                    <SideBarItem to={"/dashboard/my_account"} >
                        <ListItemIcon>
                            <AccountBoxIcon />
                        </ListItemIcon>
                        <ListItemText primary="My Profile" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding>
                    <SideBarItem to={"/dashboard/faq"} >
                        <ListItemIcon>
                            <QuizIcon />
                        </ListItemIcon>
                        <ListItemText primary="FAQ" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding>
                    <SideBarItem to={"/dashboard/live_help"} >
                        <ListItemIcon>
                            <ConnectWithoutContactIcon />
                        </ListItemIcon>
                        <ListItemText primary="Live Help" />
                    </SideBarItem>
                </ListItem>
                <ListItem disablePadding >
                    <SideBarItem to={"/dashboard/contact"} >
                        <ListItemIcon>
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