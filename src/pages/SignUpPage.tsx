import { Typography } from "@mui/material";
import Header from "../layouts/Header";
import SignUpForm from "../components/forms/SignUpForm";
import { NavLink } from "react-router-dom";

const SignUpPage = ()=>{
    
    const styles = {
        pageTitle: {
            textAlign: "center",
            marginTop: "5rem"
        },
        noticeText:{
            textAlign: "center",
            marginTop: '1rem'
        }
    }
    
    return (
        <>
        <Header />
        <Typography variant="h4" sx={styles.pageTitle} >Sign up form</Typography>
        <SignUpForm />

        <Typography component={"p"} sx={styles.noticeText}> Allready have an account ? <NavLink to={"/log-in"} > Login here</NavLink> !</Typography>
        </>
    )
}

export default SignUpPage;