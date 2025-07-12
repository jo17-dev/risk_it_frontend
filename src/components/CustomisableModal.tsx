import { Button, Modal, Stack, Typography } from "@mui/material";
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
const CustomisableModal = (
    {open, setOpen, onAcceptClicked, onRejectClicked}
    :{
        open: boolean,
        setOpen: React.Dispatch<React.SetStateAction<boolean>>,
        onAcceptClicked: ()=>void,
        onRejectClicked: ()=>void
    }
)=>{

    const styles = {
        contentWrapper: {
            maxWidth: '30rem',
            width: '80vw',
            backgroundColor: "background.default",
            marginInline: "auto",
            padding: '0.5rem',
            borderRadius: '0.2rem',
            marginTop: "20vh",
            border: "1px solid palette.error"

        },
        modalTopParent: {
            backdropFilter: "blur(5px)"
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
                <Typography color="warning" variant="h5"  sx={styles.modalItem} > <WarningAmberIcon color="warning" /> Warning ! Irreversible action </Typography>
                <Typography sx={styles.modalItem} > Do you really want to delete this provider ? You will not be able to recover it ( unless you recreate ) </Typography>
                <Stack direction={"row"} spacing={1} sx={{...styles.btnContainer, ...styles.modalItem}}>
                    <Button
                    variant="contained"
                    color="success"
                    >
                        Yes 
                    </Button>
                    <Button
                    variant="contained"
                    >
                        No / Cancel
                    </Button>
                </Stack>
            </Stack>
        </Modal>
    )
}

export default CustomisableModal;