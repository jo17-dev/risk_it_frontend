import {Stack, Typography} from "@mui/material";
import Header from "../layouts/auth/Header";
import SideBar from "../layouts/SideBar";
import MainTitle from "../components/MainTitle";
import type { Signal, User } from "../helpers/types";
import type { GridColDef } from "@mui/x-data-grid";
import DataTable from "../components/DataTable";
import { useContext, useEffect } from "react";
import { UserAuthContext } from "../contexts/UserAuthContext";
const DashboardPage = ()=>{

    // const {user, setUser} = useContext(UserAuthContext);

    // useEffect(()=>{
    //     const actualUser: User = {
    //         id: "34",
    //         fullName: "joel b",
    //         email: "deou@ouewd.dewde",
    //         password: "password",
    //         createdAt: new Date(),
    //         updatedAt: new Date()
    //     };

    //     setUser(actualUser);
        
    // }, []);
    const datasList:Signal[]  = [];
    for(let i=0; i< 123; i++){
        datasList.push(
            {
                id: (i+1).toString(),
                pair: "ZEN/USDT",
                tp: [1.2, 2.2, 2.6],
                sl: 1.12,
                entryUpperBorn: 1.13,
                entryLowerBorn: 1.13,
                createdAt: new Date(),
                type: "Crypto"
            }
        )
    }

     const columns: GridColDef<Signal>[] = [
        {
            field: 'id',
            headerName: 'ID',
            width: 90,
        },
        {
            field: 'pair',
            headerName: 'Pair',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center'
        },
        {
            field: 'entryUpperBorn',
            headerName: 'Entry upper born',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center'
        },
        {
            field: 'entryLowerBorn',
            headerName: 'Entry Lower born',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center'
        },
        {
            field: 'createdAt',
            headerName: 'Created at',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center'
        },
        {
            field: 'type',
            headerName: 'Type',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center'
        }
    ];

    
    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto"
        }
    }
    return(
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="Dashboard page" />
                    <DataTable rows={datasList} cols={columns} />
                    {/* <Typography > user email:  {user?.email} </Typography> */}
                </Stack>
            </Stack>
        </Stack>
    )
}

export default DashboardPage;