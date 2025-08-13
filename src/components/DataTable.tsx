import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { type PaginationModel, type PaginationMetaData, type CustomResponse, type DataTableRef } from '../helpers/types';
import type { AxiosResponse } from 'axios';
import { useNavigate, type NavigateFunction } from 'react-router-dom';

interface DataTableProps {
    rows: object[];
    cols: GridColDef[];
    fetchRows?: (paginationModel: PaginationModel) => Promise<AxiosResponse<CustomResponse>>;
}


const DataTable = forwardRef<DataTableRef, DataTableProps>(({ rows, cols, fetchRows }, ref) => {
    const navigate: NavigateFunction = useNavigate();

    const [paginationModel, setPaginationModel] = useState<PaginationModel>({
        page: 0,
        pageSize: 10
    });

    const [paginationMode, setPaginationMode] = useState<'client' | 'server'>(
        typeof fetchRows === 'undefined' ? 'client' : 'server'
    );

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [metadata, setMetadata] = useState<PaginationMetaData>({ totalRows: 0 });
    const [list, setList] = useState<object[]>(rows);

    const refreshData = () => {
        console.log("--- refreshing datas...");
        if (fetchRows) {
            setIsLoading(true);
            fetchRows(paginationModel)
                .then((value: AxiosResponse<CustomResponse>) => {
                    setList(
                        value.data.datas?.list.map((value: any) => ({
                            ...value,
                            id: value._id,
                            createdAt: new Date(value.createdAt)
                        })) || []
                    );

                    setMetadata(prev => value.data.datas?.metadata ? value.data.datas.metadata : prev);
                    console.log("received stuff:: ", value.data);
                })
                .catch((reason: any) => {
                    console.error(reason?.response?.data);
                    navigate('/500');
                })
                .finally(() => {
                    setIsLoading(false);
                });
        }
    };

    useImperativeHandle(ref, () => ({
        refresh: refreshData
    }));

    useEffect(() => {
        if (typeof fetchRows !== 'undefined') {
            refreshData();
        } else {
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
            backgroundColor: '#3f51b5',
            color: '#ffffff',
            '& .MuiDataGrid-colCellTitle': {
                fontSize: '1rem',
            }
        }
    };

    return (
        <DataGrid
            loading={isLoading}
            getRowClassName={(params) => params.indexRelativeToCurrentPage % 2 === 0 ? 'row-even' : 'row-odd'}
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
                        backgroundColor: 'transparent',
                    },
                },
                ...styles.table
            }}
            rows={list}
            columns={cols}
            columnBufferPx={300}
            rowCount={metadata.totalRows || 0}
            paginationMode={paginationMode}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            pageSizeOptions={[5, 10, 30]}
        />
    );
});

DataTable.displayName = 'DataTable';

export default DataTable;