import { Box, Button, Stack, Typography, useTheme } from "@mui/material";
import DoneAllIcon from '@mui/icons-material/DoneAll';

const PricingPlan = (
        {name, description, price, actionText="Buy now", advantages= []}:
        {
            name:string,
            description:string // description of the princig plan,
            price: string // price
            actionText?:string // buy now ? signup for free ?
            advantages?: string[],
        }
)=>{

    const theme = useTheme();
    
    const styles = {
        mainContainer: {
            border: "1px solid "+theme.palette.primary.main,
            height: "25rem",
            textAlign: "center",
            borderRadius: '4px',
            width: "18rem",
            marginInline: "10px"
        },
        borderBottom: {
            borderBottom: '1px solid ' + theme.palette.primary.main,
            paddingBottom: '1.4rem'
        },
        marginTop: {
            marginTop: '2rem',

        },
        btn: {
            textTransform: 'none'
        }
    }


    return (
        <Stack sx={styles.mainContainer} spacing={2}>
            <Box sx={styles.borderBottom}>
                <Typography component={"h2"} variant="h4"> {name} </Typography>
                <Typography> {description} </Typography>
            </Box>
            <Box>
                <Typography component={"h4"} variant="h4" sx={styles.marginTop} > {price} </Typography>
                <Button sx={{...styles.marginTop, ...styles.btn}}
                 variant="contained"
                 > 
                     {actionText}
                </Button>
                <Stack sx={styles.marginTop} spacing={1}>
                    {
                        advantages.map((value, index)=>

                            <Stack
                             direction={'row'}
                             paddingLeft={'1rem'}
                             spacing={1}>
                                <DoneAllIcon color="success" />
                                <Typography textAlign={'left'} 
                                key={index} 
                                > 
                                    {value} 
                                </Typography>

                             </Stack>
                        )
                    }
                </Stack>
            </Box>
        </Stack>
    )
}

export default PricingPlan;