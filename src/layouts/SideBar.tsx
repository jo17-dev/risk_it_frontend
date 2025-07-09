import { Collapse, Divider, ListItemButton, ListItemIcon, ListItemText, Stack, useTheme } from "@mui/material";
import {whiteCompleteLogoPath } from "../helpers/common";
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import InsightsIcon from '@mui/icons-material/Insights';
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

const SideBar = ()=>{
    const theme = useTheme();

    const [signalOpen, setSignalOpen] = useState(false);
    const [copyTradesOpen, setCopyTradesOpen] = useState(false);
    const [providersOpen, setProvidersOpen] = useState(false);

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
                <ListItem disablePadding>
                    <ListItemButton>
                        <ListItemIcon>
                            <InsightsIcon />
                        </ListItemIcon>
                        <ListItemText primary="Insights" />
                    </ListItemButton>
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
                            <ListItem disablePadding>
                                <ListItemButton>
                                    <ListItemIcon>
                                        <PendingActionsIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="Trades history" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemButton>
                                    <ListItemIcon>
                                        <ViewListIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="List subscriptions" />
                                </ListItemButton>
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
                            <ListItem disablePadding>
                                <ListItemButton>
                                    <ListItemIcon>
                                        <ViewListIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="My providers" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemButton>
                                    <ListItemIcon>
                                        <ConnectWithoutContactIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="Add a provider" />
                                </ListItemButton>
                            </ListItem>
                        </List>
                </Collapse>
                <ListItem disablePadding >
                    <ListItemButton >
                        <ListItemIcon>
                            <RequestQuoteIcon />
                        </ListItemIcon>
                        <ListItemText primary="My plans" />
                    </ListItemButton>
                </ListItem>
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
                                <ListItemButton>
                                    <ListItemIcon>
                                        <ViewListIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="My signals" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemButton>
                                    <ListItemIcon>
                                        <StorefrontIcon color="info" />
                                    </ListItemIcon>
                                    <ListItemText primary="Signal market" />
                                </ListItemButton>
                            </ListItem>
                        </List>
                </Collapse>                    
            </List>
            <Divider />
            <List>
                <ListItem disablePadding>
                    <ListItemButton>
                        <ListItemIcon>
                            <AccountBoxIcon />
                        </ListItemIcon>
                        <ListItemText primary="My account" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton>
                        <ListItemIcon>
                            <QuizIcon />
                        </ListItemIcon>
                        <ListItemText primary="FAQ" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton>
                        <ListItemIcon>
                            <ConnectWithoutContactIcon />
                        </ListItemIcon>
                        <ListItemText primary="Live Help" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding >
                    <ListItemButton >
                        <ListItemIcon>
                            <ContactMailIcon />
                        </ListItemIcon>
                        <ListItemText primary="Contact us" />
                    </ListItemButton>
                </ListItem>
                
            </List>
        </Stack>
        
    )
}

export default SideBar;