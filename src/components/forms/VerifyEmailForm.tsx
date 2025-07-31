import { Alert, Box, Button, FormControl, FormLabel, IconButton, Modal, Snackbar, Stack, TextField, Typography } from "@mui/material";
import SendIcon from '@mui/icons-material/Send';
import ClearIcon from '@mui/icons-material/Clear';
import { useEffect, useState, type FormEvent } from "react";
import axios, { AxiosError, type AxiosResponse } from "axios";
import type { CustomResponse } from "../../helpers/types";
import { StatusCode } from "../../helpers/StatusCode";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { useNavigate, type NavigateFunction } from "react-router-dom";
import { baseBackendUrl, endpointVerifyOTPCode } from "../../helpers/common";

// custom modal who do wether action you want by passing functions and datas to be used by those functions.
const VerifyEmailForm = (
    {open, setOpen, onSubmit, onActionCanceled, datas=undefined, navigateNextTo=undefined, onEmailConfirmed=()=>{}}
    :{
        open: boolean, // the current openState
        datas?: any, // the datas that will be used into the choice handlers
        setOpen: React.Dispatch<React.SetStateAction<boolean>>,
        onSubmit: ()=>Promise<AxiosResponse<CustomResponse>>, // confirm handler
        onActionCanceled: (params:any)=>void ,// cancel handler,
        onEmailConfirmed?: ()=>void, // execute someting else when evrything is ok, but before an eventually navigateNextTo ( that will overide any navigation use in this functino)
        navigateNextTo?: string // allows to show where to navigate after email validation or even not to!.
    }
)=>{
    const [authDigits, setAuthDigits] = useState<string>("");

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [formTitle, setFormtitle] = useState<string>("We have send you a verification email.");
    const [httpErrors, setHttpErrors] = useState<string[] | undefined>(undefined);
    const [isToastOpened, setIsToastOpened] = useState<boolean>(false);



    const navigate: NavigateFunction = useNavigate();

    const handleValueChange = (value:any, setter: React.SetStateAction<any>)=>{
        setter(value);
    }
    const handleToastClose = ()=>{
        setIsToastOpened(false);
    }

    // request to send a new OTP to the client's email
    const sendOtpEmail = ()=>{

        setIsLoading(true);
        setHttpErrors(undefined);

        onSubmit()
        .then(()=>{
            console.log("email sent")
        }).catch((reason: AxiosError<CustomResponse>)=>{
            console.log(reason.response?.data);
            setHttpErrors(
                reason.response?.data.code.map((value)=>StatusCode[value])
            )
        })
        .finally(()=>{
            setIsLoading(false);
        })
    }

    // send auth digits number received to activate the account
    const handleSubmit = (e: FormEvent<HTMLFormElement>)=>{
        setIsLoading(true);
        e.preventDefault();
        console.log("confirmed");

        axios.post(baseBackendUrl + endpointVerifyOTPCode, {
            authDigits: authDigits
        })
        .then(()=>{
            onEmailConfirmed();
            setIsToastOpened(true);
            setTimeout(()=>{
                handleToastClose();
                if(navigateNextTo){
                    navigate(navigateNextTo);
                }else{
                    setOpen(false);
                }
            }, 3000)
        }).catch((reason: AxiosError<CustomResponse>)=>{
            setHttpErrors(
                reason.response?.data.code.map((value)=>{
                    return StatusCode[value]
                })
            )
        })
        .finally(()=>{
            setIsLoading(false);
        })
    }

    const handleCancelAction = ()=>{
        console.log("cancel actions");
        onActionCanceled(datas);
        setAuthDigits("");
        setOpen(false);
    }

    const handleResendEmail = ()=>{
        sendOtpEmail();
        setFormtitle("We should have sent another email...");
    }

    useEffect(()=>{
        if(open == true){
            sendOtpEmail();
        }
    }, [open]);


    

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
        <>
        <Modal
            open={open}
            onClose={()=>{handleCancelAction}}
            sx={styles.modalTopParent}
        >
            <Box sx={styles.contentWrapper} >
                <Typography component={"h2"} textAlign={"center"} variant="h6"> {formTitle} </Typography>
                {
                    httpErrors &&
                    <Stack border={"1px solid error"} alignItems={'flex-start'} >
                        {httpErrors.map((value, index)=>{
                            return <Stack key={index} padding={0} margin={0} direction={'row'} alignItems={'center'}>
                                    <Typography color="error" >
                                        <IconButton color="error" >
                                            <ErrorOutlineIcon />
                                            </IconButton>  {value} 
                                    </Typography>
                                </Stack>
                        })}
                    </Stack>
                }
                <form onSubmit={handleSubmit} >
                    <Stack spacing={2}>
                        <FormControl>
                            <FormLabel sx={styles.label} >Please enter the code received by email</FormLabel>
                            <TextField  type="text" required={true} value={authDigits} onChange={(e)=>handleValueChange(e.target.value, setAuthDigits)} placeholder={""} />
                        </FormControl>
                        <Stack direction={"row"} spacing={2} justifyContent={"right"}>
                            <Button onClick={handleResendEmail} loading={isLoading} sx={{...styles.btn, textTransform: 'none'}}>
                                Resend email
                            </Button>
                            <Button color="warning" onClick={handleCancelAction} sx={styles.btn} variant="contained" >
                                <ClearIcon />
                                Cancel 
                            </Button>
                            <Button loading={isLoading} sx={styles.btn} type="submit" variant="contained" >
                                Verify my email
                                <SendIcon />
                            </Button>
                        </Stack>
                    </Stack>
                </form>
            </Box>
            
        </Modal>
        <Snackbar 
        sx={{marginTop: '4rem'}}
            open={isToastOpened}
            autoHideDuration={5000}
            color="success"
            anchorOrigin={{vertical: 'top', horizontal: 'right'}}
            onClose={handleToastClose}
        >
            <Alert
                onClose={handleToastClose}
                severity="success"
                variant="filled"
                sx={{ width: '100%' }}
            >
                <Typography>
                    An email has been sent to your 
                    email Address for instructions to update password
                </Typography>
            </Alert>
        </Snackbar>
        </>
    )
}

export default VerifyEmailForm;