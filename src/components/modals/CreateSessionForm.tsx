import { Box, Button, FormControl, FormLabel, Modal, Stack, TextField, Typography } from "@mui/material";
import SendIcon from '@mui/icons-material/Send';
import ClearIcon from '@mui/icons-material/Clear';
import { useState, type FormEvent } from "react";

// custom modal who do wether action you want by passing functions and datas to be used by those functions.
const CreateSessionForm = (
    {open, setOpen, onSubmit, onActionCanceled, datas=undefined}
    :{
        open: boolean, // the current openState
        datas?: any, // the datas that will be used into the choice handlers
        setOpen: React.Dispatch<React.SetStateAction<boolean>>,
        onSubmit: (params:any)=>void, // confirm handler
        onActionCanceled: (params:any)=>void // cancel handler
    }
)=>{

    const [phoneNumber, setPhoneNumber] = useState("");

    const [authDigits, setAuthDigits] = useState("");

    const [isAuthDigitInputDisplayed, setIsAuthDigitInputDisplayed] = useState<boolean>(false);


    const handleValueChange = (value:any, setter: React.SetStateAction<any>)=>{
        setter(value);
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log("confirmed");

        onSubmit({
            phoneNumber: phoneNumber,
            authDigits: authDigits
        });

        // we gonna check if the backend response is good ( have found the account by his number )
        // before displaying the auth digits input or others
        if(isAuthDigitInputDisplayed == false){
            setIsAuthDigitInputDisplayed(true);
        }else{
            setOpen(false);
        }
    }

    const handleCancelAction = ()=>{
        console.log("cancel actions");
        onActionCanceled(datas);
        setAuthDigits("");
        setPhoneNumber("");
        setIsAuthDigitInputDisplayed(false);
        setOpen(false);
    }

    

    const styles = {
        contentWrapper: {
            maxWidth: '30rem',
            width: '80vw',
            backgroundColor: "background.default",
            marginInline: "auto",
            padding: '0.5rem',
            borderRadius: '0.2rem',
            marginTop: "20vh",
        },
        modalTopParent: {
            backdropFilter: "blur(7px)"
        },
        btnContainer: {
            justifyContent: "flex-end"
        },
        label: {
            textAlign: "left"
        },
        btn:{
            width: "fit-content",
            marginLeft: "auto",
            martinRight: "0"
        },
    }

    return (
        <Modal
            open={open}
            onClose={()=>{handleCancelAction}}
            sx={styles.modalTopParent}
        >
            <Box sx={styles.contentWrapper} >
                <Typography component={"h2"} textAlign={"center"} variant="h6">Let's create a session for your new provider !</Typography>
                <form onSubmit={handleSubmit} >
                    <Stack spacing={2}>
                        <FormControl>
                            <FormLabel sx={styles.label} >Enter your phone number</FormLabel>
                            <TextField  type="tel" required={true} value={phoneNumber} onChange={(e)=>handleValueChange(e.target.value, setPhoneNumber)} placeholder={"exple: '+1-514-XXX-xxxx' "} />
                        </FormControl>
                        {
                            isAuthDigitInputDisplayed &&
                            <FormControl>
                                <FormLabel sx={styles.label} >Enter the code you via telegram / message:</FormLabel>
                                <TextField  type="text" required={true} value={authDigits} onChange={(e)=>handleValueChange(e.target.value, setAuthDigits)} placeholder={"exple: '+1-514-XXX-xxxx' "} />
                            </FormControl>
                        }
                        <Stack direction={"row"} spacing={2} justifyContent={"right"}>
                            <Button color="warning" onClick={handleCancelAction} sx={styles.btn} variant="contained" >
                                <ClearIcon />
                                Cancel 
                            </Button>
                            <Button sx={styles.btn} type="submit" variant="contained" >
                                {isAuthDigitInputDisplayed ? "Send Auth Digits" : "Send"}
                                <SendIcon />
                            </Button>
                        </Stack>
                    </Stack>
                </form>
            </Box>

        </Modal>
    )
}

export default CreateSessionForm;