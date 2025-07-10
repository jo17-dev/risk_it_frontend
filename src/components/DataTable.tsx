import { DataGrid, type GridColDef } from '@mui/x-data-grid';

const DataTable = ({rows, cols}: { rows:Object[] ,cols:GridColDef[]})=>{

    const styles = {
        table: {
            maxHeight: '75vh',
            width: "95%",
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
        <DataGrid
            getRowClassName={
                (params)=> params.indexRelativeToCurrentPage % 2 == 0 ? 'row-even' : 'row-odd'
            }
            sx={{
                    '& .row-even': {
                        backgroundColor: 'background.default',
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
            rows={rows}
            columns={cols}
            columnBufferPx={300}
            initialState={{
                pagination: {
                    paginationModel:{
                        pageSize: 10
                    }
                }
            }}
            pageSizeOptions={[5, 10, 30]}
            disableRowSelectionOnClick
        />
    )
}

export default DataTable;