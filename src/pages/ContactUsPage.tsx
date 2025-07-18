import { Box, Stack, Typography} from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import { grey } from "@mui/material/colors";
import ContactUsForm from "../components/forms/ContactUsForm";
import OpeningHours from "../components/OpeningHours";
import EmailIcon from '@mui/icons-material/Email';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TelegramIcon from '@mui/icons-material/Telegram';
import { contactEmail } from "../helpers/common";

const ContactUsPage = ()=>{
    
    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto"
        },
        timeText: {
            color: grey[600],
            textAlign: 'right'
        },
        splitter: {
            paddingTop: '4rem',
            justifyContent: 'space-around',
            width: '100%',
            maxWidth: 1200,
            marginInline: 'auto',
            flexWrap: 'wrap'
        },
        formContainer: {
            minWidth: "20rem",
            maxWidth: "30rem",
            width: "100%",
        },
    }

    return(
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="Contact us" />
                    <Stack direction={'row'} sx={styles.splitter} >
                        <Stack style={styles.formContainer} spacing={2}>
                            <ContactUsForm />
                            <Stack justifyContent={'right'} direction={'row'} spacing={1}>
                                <EmailIcon /> <Typography> {contactEmail} </Typography>
                            </Stack>
                            <Stack justifyContent={'right'}  direction={'row'} spacing={2}>
                                <Typography> {"Follow us"} </Typography>
                                <InstagramIcon color="primary" />
                                <LinkedInIcon color="primary" />
                                <TelegramIcon color="primary" />
                            </Stack>
                        </Stack>
                        <Box>
                            <OpeningHours />
                        </Box>
                    </Stack>
                </Stack>
            </Stack>
        </Stack>
    )
}


export default ContactUsPage;