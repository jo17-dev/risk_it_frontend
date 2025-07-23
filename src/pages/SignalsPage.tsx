import {Stack} from "@mui/material";
import { useEffect, useState } from "react";
import type { Signal } from "../helpers/types";
import type { GridColDef } from "@mui/x-data-grid";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import DataTable from "../components/DataTable";

const SignalsPage = ()=>{

    const [signals, setSignals] = useState<Signal[]>([]);

    useEffect(()=>{
        setSignals(()=>{
            const result: Signal[] = [];
            for(let i=0; i<45; i++){
                result.push({
                    id: (i+1).toString(),
                    pair: "TRUMP/USDT",
                    tp: [1.12, 1.127, 1.14],
                    sl: 1.10,
                    entryUpperBorn: 1.095,
                    entryLowerBorn: 1.07,
                    createdAt: new Date(),
                    type: "crypto"
                })
            }

            return result;
        })
    }, []);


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
                    <DataTable rows={signals} cols={columns} />
                </Stack>
            </Stack>
        </Stack>
    )
}

export default SignalsPage;