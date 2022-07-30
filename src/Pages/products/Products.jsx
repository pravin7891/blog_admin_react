import React, { useState, useEffect } from 'react'

import PageHeader from '../../components/PageHeader'
import MyTableWithPaging from '../../components/table/MyTableWithPaging';
import Layout from '../../Layouts'

const Products = () => {
    const columns = [
            {
                label: 'Tracking ID',
                field: 'id',
                link: true
            },
            {
                label: 'Name',
                field: 'first_name',
                link: false
            },
            {
                label: 'Last Name',
                field: 'last_name',
                link: false
            },
        ];
    const [rows, setRows] = useState([])



    const [page, setPage] = React.useState(1);
    const [rowsPerPage, setRowsPerPage] = React.useState(25);
    const getPagiatedData = (page) => {
        fetch(`https://reqres.in/api/users?page=${page}`, {
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json"
            }
        })
        .then(function(response) {
            return response.text();
            })            
            .then(result => {
                let listdata = JSON.parse(result);
                console.log('RES: ', listdata);
                setRows(listdata.data);
            })
            .catch((err) =>{
                console.log(err)
            })
    }
    // Avoid a layout jump when reaching the last page with empty rows.
    const emptyRows =
        page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
        getPagiatedData(newPage);
        console.log('PAge change clicked');
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 25));
        setPage(1);
    };

    useEffect(() => {
        getPagiatedData(1);
    },[]);
    return (
        <Layout>
            <PageHeader header={`Manage Products`} />
            {/* <Box sx={{ height: 'auto', width: '100%' }}>
            <DataGrid
                hideFooter= {true}
                rows={rows}
                columns={columns}
                pageSize={1}
                rowsPerPageOptions={[1, 5]}
                checkboxSelection
                disableSelectionOnClick
            />
            </Box> */}
            { rows.length }
            <MyTableWithPaging 
                    handleChangeRowsPerPage={handleChangeRowsPerPage} 
                    handleChangePage={handleChangePage} 
                    rows={rows}
                    columns={ columns } 
                    page={page}
                    rowsPerPage={rowsPerPage}
                    count={150}
                    />
        </Layout>
    )
}

export default Products;
