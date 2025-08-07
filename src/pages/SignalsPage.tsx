import {Stack} from "@mui/material";
import { useState } from "react";
import type { PaginationModel, Signal } from "../helpers/types";
import type { GridColDef } from "@mui/x-data-grid";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import DataTable from "../components/DataTable";
import axios from "axios";
import { baseBackendUrl, endpointSignalList } from "../helpers/common";

const SignalsPage = ()=>{

    const [signals] = useState<Signal[]>([]);


    // signals fetcher. we just tell to table component where to find it hahah
    const fetchSignals = (paginationModel: PaginationModel)=>{

        return axios.get(baseBackendUrl + endpointSignalList, {
            params: {
                page: paginationModel.page,
                pageSize: paginationModel.pageSize
            }
        })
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
            field: 'tp',
            headerName: 'Take profits',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=>{
                return (row.tp[row.tp.length -1] || 'N/A')
            }
        },
        {
            field: 'sl',
            headerName: 'Stop Loss',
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
            headerAlign: 'center',
            valueGetter: (_value, row)=>{
                return row.createdAt.toLocaleTimeString()
            }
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
        },
        btn: {
            width: "fit-content"
        }
    }
    
    return (
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer}>
                    <MainTitle content="My signals" />
                    <DataTable fetchRows={fetchSignals} rows={signals} cols={columns} />
                </Stack>
            </Stack>
        </Stack>
    )
}

export default SignalsPage;