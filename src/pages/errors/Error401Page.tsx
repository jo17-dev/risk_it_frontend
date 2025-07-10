import { Typography } from "@mui/material"
const Error401Page = ()=>{

    return (
        <>
        <Typography variant="h4" sx={{marginTop: '4rem'}} textAlign={'center'} >401 | Unauthorized. </Typography>
        <Typography component={"p"} marginTop={'1rem'} textAlign={"center"} > Sorry, you can't access to this page at this moment. Please, feel free to contact us </Typography>
        </>
    )
};

export default Error401Page;