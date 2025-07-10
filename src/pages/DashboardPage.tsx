import { Stack } from "@mui/material";
import Header from "../layouts/auth/Header";
import SideBar from "../layouts/SideBar";
import MainTitle from "../components/MainTitle";

const DashboardPage = ()=>{
    return(
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <MainTitle content="Dashboard page" />
            </Stack>
        </Stack>
    )
}

export default DashboardPage;