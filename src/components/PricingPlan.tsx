import { Alert, Box, Button, Snackbar, Stack, Typography, useTheme } from "@mui/material";
import DoneAllIcon from '@mui/icons-material/DoneAll';
import CustomisableModal from "./modals/CustomisableModal";
import { useState } from "react";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointChoosePlan } from "../helpers/common";
import type { CustomResponse, PricingPlanItem } from "../helpers/types";
import { StatusCode } from "../helpers/StatusCode";

const PricingPlan = (
        {plan:{_id, name, description, price, actionText="Buy now", advantages= [], isCurrentPlan, isPlanAvaliable}, onPlanUpdate}:
        {
            plan: PricingPlanItem,
            onPlanUpdate: ()=>void
        }
)=>{

    const theme = useTheme();

    const [isModalOpened, setIsModalOpened] = useState<boolean>(false); // tells wether the modal is opened or closed
    const [isToastOpened, setIsToastOpened] = useState<boolean>(false);
    const [planUpdateError, setPlanUpdateError] = useState<string | undefined>(undefined); // http errors when a request to update the current plans is not sucessfull
    const [isLoading, setIsLoading] = useState<boolean>(false); // loading state of http request for animations


    const outlineColor = (
        isCurrentPlan ? theme.palette.success.main 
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
        setPlanUpdateError(undefined);
        setIsLoading(true);
        axios.patch(baseBackendUrl + endpointChoosePlan, {
            planId: planId
        })
        .then((value: AxiosResponse<CustomResponse>)=>{
            onPlanUpdate()
            console.log(value);
        })
        .catch((reason: AxiosError<CustomResponse>)=>{
            setPlanUpdateError(
                reason.response?.data.code.map((value)=> StatusCode[value]).join(". ")
            )
            console.log(reason.response?.data);
        })
        .finally(()=>{
            setIsLoading(false);
            setIsToastOpened(true);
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
                 disabled={isCurrentPlan || !isPlanAvaliable}
                 onClickCapture={handleChoosePlanClick}
                 variant="contained"
                 loading={isLoading}
                 > 
                    { 
                        isCurrentPlan ? 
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
            color={planUpdateError ? "error" : "success"}
            anchorOrigin={{vertical: 'top', horizontal: 'right'}}
            onClose={handleToastClose}
        >
            <Alert
                onClose={handleToastClose}
                severity={planUpdateError ? "error" : "success"}
                variant="filled"
                sx={{ width: '100%' }}
            >
                <Typography>
                    {
                        !planUpdateError ? 
                            "An email has been sent to you for payment instructions."
                        :   "Failed to choose the plan; " + planUpdateError 
                    }
                     
                </Typography>
            </Alert>
        </Snackbar>
        </>
    )
}

export default PricingPlan;