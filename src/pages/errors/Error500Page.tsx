import { Typography } from "@mui/material"
const Error500Page = ()=>{

    return (
        <>
        <Typography variant="h4" sx={{marginTop: '4rem'}} textAlign={'center'} >500 | we ran into an error. </Typography>
        <Typography component={"p"} marginTop={'1rem'} textAlign={"center"} > Sorry, this page wont work for now. Please try again later or contact us </Typography>
        </>
    )
};

export default Error500Page;