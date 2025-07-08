import { Typography } from "@mui/material";
import Header from "../layouts/Header";
import LogginForm from "../components/forms/LogginForm";
import { NavLink } from "react-router-dom";

const LogginPage = ()=>{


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
        <Typography variant="h4" sx={styles.pageTitle} >Welcome back !</Typography>
        <LogginForm />
        <Typography component={"p"} sx={styles.noticeText}> You don't have an account yet ? <NavLink to={"/sign-up"} >it's free here</NavLink> !</Typography>
        </>
    );
}

export default LogginPage;