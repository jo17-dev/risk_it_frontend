import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import { type PaginationModel, type PaginationMetaData, type CustomResponse } from '../helpers/types';
import type { AxiosResponse } from 'axios';
import { useNavigate, type NavigateFunction } from 'react-router-dom';

const DataTable = ({rows, cols, fetchRows}: 
    {
        rows:Object[],
        cols:GridColDef[],
        // fetchRows is used to sync pagination with the backend, allowing to fetch new datas using the pagination model
        fetchRows?: (paginationModel:PaginationModel) => Promise<AxiosResponse<CustomResponse>>
    })=>{

    const navigate:NavigateFunction = useNavigate();

    const [paginationModel, setPaginationModel] = useState<PaginationModel> ({
        page: 0,
        pageSize: 10
    });

    const [paginationMode, setPaginationMode] = useState<"client" | "server">(
        typeof(fetchRows) == 'undefined' ?  "client" : "server"
    );

    const [isLoading, setIsLoading] = useState<boolean>(false); // loading state of datas


    const [metadata, setMetadata] = useState<PaginationMetaData>({totalRows: 0});

    const [list, setList] = useState<Object[]>(rows);


    useEffect(()=>{
        console.log("metadata-- ", metadata);
        if(typeof(fetchRows) != 'undefined'){
            setIsLoading(true);
            fetchRows(paginationModel)
            .then((value: AxiosResponse<CustomResponse>)=>{
                setList(
                    value.data.datas?.list.map((value:any)=>{
                        return {
                            ...value,
                            id: value._id,
                            createdAt: new Date(value.createdAt)
                        }
                    })
                    
                    || []
                );

                setMetadata((prev: PaginationMetaData)=>{
                    console.log(value.data.datas?.metadata)
                    return value.data.datas?.metadata ? value.data.datas?.metadata : prev
                });
        })
        .catch((reason: any)=>{
            console.error(reason?.response?.data);
            navigate('/500');
        })
        .finally(()=>{
            setIsLoading(false);
        })
        }else{
            console.warn("fetch datas not present");
        }

    }, [paginationModel]);

    const styles = {
        table: {
            maxHeight: '75vh',
            width: "100%",
            marginInline: "auto",
            marginTop: "1.5rem",
            zIndex: 0,
        },
        header: {
            backgroundColor: '#3f51b5', // Couleur primaire
            color: '#ffffff',
            '& .MuiDataGrid-colCellTitle': {
                fontSize: '1rem',
            }
        }
    }

    return (
        <>
        <DataGrid
            loading={isLoading}
            getRowClassName={
                (params)=> params.indexRelativeToCurrentPage % 2 == 0 ? 'row-even' : 'row-odd'
            }
            sx={{
                    '& .row-even': {
                        backgroundColor: 'background.paper',
                        '&:hover': {
                            backgroundColor: 'transparent',
                        },
                    },
                    '& .row-odd': {
                        backgroundColor: 'action.hover',
                        '&:hover': {
                            backgroundColor: 'tranparent',
                        },
                    },
                    ...styles.table
                }}
            rows={list}
            columns={cols}
            columnBufferPx={300}
            rowCount={metadata.totalRows || 0}
            paginationMode= {paginationMode}

            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            pageSizeOptions={[5, 10, 30]}
            
        />
        <p> meta datas:: {JSON.stringify(metadata)} </p>
        </>
    )
}

export default DataTable;