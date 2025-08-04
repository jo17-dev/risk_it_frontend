import { Alert, Box, Button, Snackbar, Stack, Typography, useTheme } from "@mui/material";
import DoneAllIcon from '@mui/icons-material/DoneAll';
import CustomisableModal from "./modals/CustomisableModal";
import { useState } from "react";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointChoosePlan } from "../helpers/common";
import type { CustomResponse, PricingPlanItem } from "../helpers/types";

const PricingPlan = (
        {_id, name, description, price, actionText="Buy now", advantages= [], isCurrentPlan, isPlanAvaliable}:
        PricingPlanItem
)=>{

    const theme = useTheme();

    const [isModalOpened, setIsModalOpened] = useState<boolean>(false); // tells wether the modal is opened or closed
    const [isToastOpened, setIsToastOpened] = useState<boolean>(false);
    const [isActualPlan, setIsActualPlan] = useState<boolean>(isCurrentPlan);


    const outlineColor = (
        isActualPlan ? theme.palette.success.main 
        : isPlanAvaliable ?  
            theme.palette.primary.main
            : theme.palette.grey[700]

    );
    
    const styles = {
        mainContainer: {
            border: "1px solid "+ outlineColor,
            height: "25rem",
            textAlign: "center",
            borderRadius: '4px',
            width: "18rem",
            marginInline: "10px"
        },
        borderBottom: {
            borderBottom: '1px solid ' + outlineColor,
            paddingBottom: '1.4rem'
        },
        marginTop: {
            marginTop: '2rem',

        },
        btn: {
            textTransform: 'none'
        }
    }

    // make the request to select this plan as the client's plan
    const handleChoosePlanSubmition = (planId:string)=>{
        axios.patch(baseBackendUrl + endpointChoosePlan, {
            planId: planId
        })
        .then((value: AxiosResponse<CustomResponse>)=>{
            console.log(value);
            setIsToastOpened(true);
            setIsActualPlan(true);
        })
        .catch((reason: AxiosError<CustomResponse>)=>{
            console.log(reason.response?.data);
        })
    }

    const handleChoosePlanClick = ()=>{
        console.log("trying to handle chosse a new plan");
        setIsModalOpened(true);
    }

    const handleToastClose = ()=>{
        setIsToastOpened(false);
    }

    return (
        <>
        <Stack sx={styles.mainContainer} spacing={2}>
            <Box sx={styles.borderBottom}>
                <Typography component={"h2"} variant="h4">
                    {name} 

                </Typography>
                <Typography> {description} </Typography>
            </Box>
            <Box>
                <Typography component={"h4"} variant="h4" sx={styles.marginTop} > {price} </Typography>
                <Button
                 sx={{...styles.marginTop, ...styles.btn}}
                 disabled={isActualPlan || !isPlanAvaliable}
                 onClickCapture={handleChoosePlanClick}
                 variant="contained"
                 > 
                    { 
                        isActualPlan ? 
                        "This is your current plan"
                        : !isPlanAvaliable ? "Not available right now"
                        : actionText
                    }
                </Button>
                <Stack  sx={styles.marginTop} spacing={1}>
                    {
                        advantages.map((value, index)=>

                            <Stack
                             key={index}
                             direction={'row'}
                             paddingLeft={'1rem'}
                             spacing={1}>
                                <DoneAllIcon color="success" />
                                <Typography textAlign={'left'}> 
                                    {value} 
                                </Typography>

                             </Stack>
                        )
                    }
                </Stack>
            </Box>
        </Stack>
        <CustomisableModal
            open={isModalOpened}
            setOpen={setIsModalOpened}
            onActionCanceled={()=>{}}
            onActionconfirmed={handleChoosePlanSubmition}
            datas={_id}
        />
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
                    email 
                </Typography>
            </Alert>
        </Snackbar>
        </>
    )
}

export default PricingPlan;