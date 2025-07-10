import { Stack } from "@mui/material";
import Header from "../layouts/auth/Header";
import SideBar from "../layouts/SideBar";

const DashboardPage = ()=>{
    return(
        <Stack direction={"row"}>
            <SideBar />
            <Header />
        </Stack>
    )
}

export default DashboardPage;