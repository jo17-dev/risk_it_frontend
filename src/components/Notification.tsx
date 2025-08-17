import { Alert, Snackbar, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import type { CustomNotifType } from "../helpers/types";

const Notification = ({
    content, isToastOpened, notifType, setIsToastOpened=()=>{}
}: {
    content: string,
    isToastOpened: boolean
    notifType: CustomNotifType,
    setIsToastOpened: (value:boolean)=>void
})=>{

    const [isOpened, setIsOpened] = useState<boolean>(isToastOpened);


    const handleToastClose = ()=>{
        console.log("closed");
        setIsOpened(false);
        setIsToastOpened(false);
    }

    useEffect(()=>{
        console.log("toas open stae change")
        setIsOpened(isToastOpened);
    }, [isToastOpened])

    return (
        <Snackbar 
        sx={{marginTop: '4rem'}}
            open={isOpened}
            autoHideDuration={3000}
            color={notifType}
            anchorOrigin={{vertical: 'top', horizontal: 'right'}}
            onClose={handleToastClose} >
            <Alert
                onClose={handleToastClose}
                severity={notifType}
                variant="filled"
                sx={{ width: '100%' }} >
                <Typography>
                    {content}
                </Typography>
            </Alert>
        </Snackbar>
    );

}


export default Notification;