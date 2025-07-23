import {Modal} from "@mui/material";
// custom modal who do wether action you want by passing functions and datas to be used by those functions.
const ShowOffModal = (
    {open, setOpen, children}
    :{
        open: boolean, // the current openState
        setOpen: React.Dispatch<React.SetStateAction<boolean>>,
        children: React.ReactNode
        onActionconfirmed?: (params:any)=>void, // confirm handler
        onActionCanceled?: (params:any)=>void // cancel handler
    }
)=>{
    const styles = {
        modalTopParent: {
            backdropFilter: "blur(7px)"
        }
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
            <>
            {children}
            </>
        </Modal>
    )
}

export default ShowOffModal;