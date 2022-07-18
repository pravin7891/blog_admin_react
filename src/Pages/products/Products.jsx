import React from 'react'
import PageHeader from '../../components/PageHeader'
import Layout from '../../Layouts'
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const Products = () => {
    const rows = [];
    return (
        <Layout>
            <PageHeader header={`Manage Products`} />
            <TableContainer component={Paper}  className="table">
                <Table sx={{ minWidth: 650 }} aria-label="Manage Products">
                    <TableHead>
                    <TableRow>
                        <TableCell className="tableCell">Tracking ID</TableCell>
                        <TableCell className="tableCell">Product</TableCell>
                        <TableCell className="tableCell">Customer</TableCell>
                        <TableCell className="tableCell">Date</TableCell>
                        <TableCell className="tableCell">Amount</TableCell>
                        <TableCell className="tableCell">Payment Method</TableCell>
                        <TableCell className="tableCell">Status</TableCell>
                    </TableRow>
                    </TableHead>
                    <TableBody>
                    {rows.map((row) => (
                        <TableRow
                        key={row.name}
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell className="tableCell">{row.id}</TableCell>
                            <TableCell className="tableCell">
                                <div className="cellWrapper">
                                <img src={row.avatar} alt="" className="image" />
                                {row.product}
                                </div>
                            </TableCell>
                            <TableCell className="tableCell">{row.first_name}</TableCell>
                            <TableCell className="tableCell">{row.date}</TableCell>
                            <TableCell className="tableCell">{row.email}</TableCell>
                            <TableCell className="tableCell">{row.email}</TableCell>
                            <TableCell className="tableCell">
                                <span className={`status ${row.email}`}>{row.email}</span>
                            </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Layout>
    )
}

export default Products;
