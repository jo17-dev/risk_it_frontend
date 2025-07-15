import { useEffect, useState } from "react";
import type { Trade } from "../helpers/types";
import { Box, Button, colors, IconButton, Stack, Typography } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import DataTable from "../components/DataTable";
import type { GridColDef, GridRowId } from "@mui/x-data-grid";
import CustomisableModal from "../components/CustomisableModal";
import DeleteSharpIcon from '@mui/icons-material/DeleteSharp';
import CloseIcon from '@mui/icons-material/Close';



const TradesHistoryPage = ()=>{

    // this is a type used by a modal to basicly to switch betwen handlers function
    //  - to use when instantiating models

    const MODAL_INVOKER = {
        deleteAll: "deleteAll",
        deleteItem: "deleteItem"
    }

    const [trades, setTrades] = useState<Trade[]>([]);

    // datas that will be passed to confirm / cancel hanlder function in modal
    const [modalDatas, setModalsData] = useState<string | number | any>(undefined); 
    const [modalInvoker, setModalInvoker] = useState<string>(MODAL_INVOKER.deleteItem);
    
    // modal opening state
    const [modalOpened, setModalOpened] = useState<boolean>(false); 


    const deleteTrade = (id:GridRowId)=>{
        console.log("deleted item", id);
        setModalsData(undefined);
    }

    const deleteAllTrades = ()=>{
        console.log("Deleted all trades from the history");
    }

    const handleDeletelItem = (id: GridRowId)=>{
        console.log("attempt to delete ", id);
        setModalsData(id);
        setModalOpened(true);
    }

    const handleDeleteAllTrades = ()=>{
        console.log("attempt to delete all ");
        setModalInvoker(MODAL_INVOKER.deleteAll);
        setModalOpened(true);

    }

    const columns: GridColDef<Trade>[] = [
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
            headerAlign: 'center',
            valueGetter: (_value, row)=> row.signal.pair
        },
        {
            field: 'amountTraded',
            headerName: 'Ammount Traded',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center'
        },
        {
            field: 'marge',
            headerName: 'Benefits / Losses',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            renderCell: (params)=>{
                return (
                    <Typography 
                        sx={styles.ammountsTableDataItems} 
                        textOverflow={"ellipsis"} 
                        color={parseFloat(params.value) > 0  ? "success" : "error"} > {params.value} 
                    </Typography>
                );
            }
        },
        {
            field: 'entryUpperBorn',
            headerName: 'Entry upper born',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=> row.signal.entryUpperBorn
        },
        {
            field: 'entryLowerBorn',
            headerName: 'Entry Lower born',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=> row.signal.entryLowerBorn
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
            field: 'updatedAt',
            headerName: 'Updated at',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=>{
                return row.updatedAt.toLocaleTimeString()
            }
        },
        {
            field: 'type',
            headerName: 'Type',
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=> row.signal.type,
        },
        {
            field: "actions",
            headerName: "Actions",
            minWidth: 110,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            sortable: false,
            filterable: false,
            renderCell: (params)=> {

                const id = params.id;

                return <>
                    <IconButton title="delete this trade from history" onClick={ ()=>{
                        handleDeletelItem(id)
                    } }>
                        <DeleteSharpIcon  color="error" />
                    </IconButton>
                </>
            }

        }
    ];
    

    useEffect(()=>{
        setTrades(
            ()=>{
                let providersList: Trade[] = [];
                for(let i=0; i< 34; i++ ){
                    providersList.push(
                        {
                            id: (i+1).toString(),
                            signal: {
                                id: "000",
                                pair: "TRUMP/USDT",
                                tp: [1.11, 1.12, 1.16],
                                sl: 1.07,
                                entryLowerBorn: 1.08,
                                entryUpperBorn: 1.10,
                                createdAt: new Date(),
                                type: "crypto"

                            },
                            amountTraded: 10,
                            marge: (i % 5 == 0) ? -5.234 : Math.random() * 20 ,
                            createdAt: new Date(),
                            updatedAt: new Date()
                        }
                    );
                }

                return providersList;
            }
        )
    }, []);

    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto"
        },
        btn: {
            width: "fit-content"
        },
        ammountsTableDataItems: {
            alignmentBaseline: "central", 
            padding: '0.8rem',
            overflow: "ellipsis",
            whiteSpace: "nowrap",

        }
    }

    return (
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer}>
                    <MainTitle content="My trades history" />
                    <Button onClick={handleDeleteAllTrades} sx={{...styles.btn, textTransform: "none"}} color="error" variant="contained" > <CloseIcon />   Delete all</Button>
                    <DataTable rows={trades} cols={columns} />
                    <CustomisableModal 
                     datas={modalDatas}
                     open={modalOpened}
                     setOpen={setModalOpened}  
                     onActionCanceled={()=>{}} 
                     onActionconfirmed={modalInvoker == MODAL_INVOKER.deleteItem ? deleteTrade : deleteAllTrades} 
                     />
                </Stack>
            </Stack>
        </Stack>
    )
    
}

export default TradesHistoryPage;