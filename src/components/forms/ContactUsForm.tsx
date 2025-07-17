import { Button, FormControl, FormLabel, Stack, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import SendIcon from '@mui/icons-material/Send';

const ContactUsForm = ()=>{


    const [email, setEmail] = useState<string>("");
    const [emailObject, setEmailObject] = useState<string>("");
    const [emailContent, setEmailContent] = useState<string>("");

    const handleValueChange = (value:any, setter: React.SetStateAction<any>)=>{
        setter(value);
    }

    useEffect(()=>{
        setEmail("personal@gmail.com")
    }, []);


    const styles = {
        formContainer: {
            minWidth: "20rem",
            maxWidth: "30rem",
            width: "100%",
        },
        btn:{
            width: "fit-content",
            marginLeft: "auto",
            martinRight: "0",
        },
        label: {
            textAlign: "left"
        }
    }

    return (
        <form style={styles.formContainer}>
            <Stack spacing={2}>
                <FormControl >
                    <FormLabel sx={styles.label} >Your email goes here</FormLabel>
                    <TextField disabled={true} type="text" required={true} value={email} onChange={(e)=>handleValueChange(e.target.value, setEmail)} placeholder={"example@gmail.com"} />
                </FormControl>
                <FormControl >
                    <FormLabel sx={styles.label} >Object of message</FormLabel>
                    <TextField autoFocus type="text" required={true} value={emailObject} onChange={(e)=>handleValueChange(e.target.value, setEmailObject)} placeholder={"exemple: functionality needed"} />
                </FormControl>
                <FormControl >
                    <FormLabel sx={styles.label} >Your message</FormLabel>
                    <TextField multiline={true} rows={4} type="text" required={true} value={emailContent} onChange={(e)=>handleValueChange(e.target.value, setEmailContent)} placeholder={"your message"} />
                </FormControl>
                <Button sx={styles.btn} type="submit" variant="contained" >
                    Send 
                    <SendIcon sx={{marginLeft: '0.4rem'}} />
                </Button>
            </Stack>
        </form>
    )
}


export default ContactUsForm;