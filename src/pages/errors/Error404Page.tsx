import { Typography } from "@mui/material"
import { Link, useNavigate } from "react-router-dom";

const Error404Page = ()=>{
    
    const navigate = useNavigate();

    return (
        <>
        <Typography variant="h4" sx={{marginTop: '4rem'}} textAlign={'center'} >404 | Page not found. </Typography>
        <Typography component={"p"} marginTop={'1rem'} textAlign={"center"} > Since we are working on it, you should navigate to the previous page </Typography>
        </>
    )
};

export default Error404Page;