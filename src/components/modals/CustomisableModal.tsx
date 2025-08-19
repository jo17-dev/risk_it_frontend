import { Button, Modal, Stack, Typography } from "@mui/material";
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import type { ModalContent } from "../../helpers/types";
// custom modal who do wether action you want by passing functions and datas to be used by those functions.
const CustomisableModal = (
    {open, setOpen, onActionconfirmed, onActionCanceled, datas, content}
    :{
        open: boolean, // the current openState
        datas: any, // the datas that will be used into the choice handlers
        setOpen: React.Dispatch<React.SetStateAction<boolean>>,
        onActionconfirmed: (params:any)=>void, // confirm handler
        onActionCanceled: (params:any)=>void, // cancel handler
        content?: ModalContent
    }
)=>{

    const handleConfirmAction = ()=>{
        console.log("confirmed");
        onActionconfirmed(datas);
        setOpen(false);
    }

    const handleCancelAction = ()=>{
        console.log("cancel actions");
        onActionCanceled(datas);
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
        modalItem:{
            marginTop: "1rem"
        },
    }

    return (
        <Modal
            open={open}
            onClose={()=>{
                setOpen(false)
                console.log("closed");
            }}
            sx={styles.modalTopParent}
        >
            <Stack sx={styles.contentWrapper} >
                <Typography color="warning" variant="h5"  sx={styles.modalItem} > <WarningAmberIcon color="warning" /> {content?.title  || "Warning ! Irreversible action"} </Typography>
                <Typography sx={styles.modalItem} >
                    {content?.body || "Do you really want to perform this action ? you won't be able to do a step back after"}
                </Typography>
                <Stack direction={"row"} spacing={1} sx={{...styles.btnContainer, ...styles.modalItem}}>
                    <Button
                    variant="contained"
                    color="success"
                    onClick={handleConfirmAction}
                    >
                        Yes 
                    </Button>
                    <Button
                    variant="contained"
                    onClick={handleCancelAction}
                    >
                        No / Cancel
                    </Button>
                </Stack>
            </Stack>
        </Modal>
    )
}

export default CustomisableModal;