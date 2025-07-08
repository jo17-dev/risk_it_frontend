import { Typography } from "@mui/material";
import Header from "../layouts/Header";

const LogginPage = ()=>{


    const styles = {
        pageTitle: {
            textAlign: "center",
            marginTop: "5rem"
        }
    }
    
    return (
        <>
        <Header />
        <Typography variant="h4" sx={styles.pageTitle} >Welcome back !</Typography>
        </>
    );
}

export default LogginPage;