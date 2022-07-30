import React from 'react'
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Checkbox from '@mui/material/Checkbox';
import Box from '@mui/material/Box';
import TableFooter from '@mui/material/TableFooter';

import TablePagination from '@mui/material/TablePagination';
import TablePaginationActions from '../../components/table/TablePaginationActions';
import { Link } from 'react-router-dom';

function MyTableWithPaging({ rows, columns, handleChangePage, handleChangeRowsPerPage, rowsPerPage, page, count}) {
    const from = ((page - 1) * rowsPerPage) + 1;
    const to = ( page * rowsPerPage );
    console.log(`page: ${page} perPage: ${rowsPerPage} from: ${from} To: ${to}`);
    return (
        <div>
            <TableContainer component={Paper}  className="table">
                <Table sx={{ minWidth: 650 }} aria-label="Manage Products">
                    <TableHead>
                    <TableRow>
                        <TableCell className="tableCell"><Checkbox /></TableCell>
                        {
                            columns.map((col, i) => (
                                <TableCell key={i} className="tableCell">{ col.label }</TableCell>
                            ))
                        }
                    </TableRow>
                    </TableHead>
                    <TableBody>
                    {rows.map((row, j) => (
                        <TableRow
                        key={j}
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell className="tableCell">
                                <Checkbox defaultChecked />
                            </TableCell>
                            <TableCell className="tableCell">{
                                columns[0].link ? (
                                    <Link to={`/users/${row.id}`}>{row[columns[0].field]}</Link>
                                ) : row[columns[0].field]                                
                                }
                            </TableCell>
                            <TableCell className="tableCell">
                                <div className="cellWrapper">
                                {row[columns[1].field]}
                                </div>
                            </TableCell>
                            <TableCell className="tableCell">{row[columns[2].field]}</TableCell>                            
                        </TableRow>
                    ))}
                    </TableBody>

                    <TableFooter>
                        <TableRow>
                            <TablePagination
                            rowsPerPageOptions={[25, 50, 100, { label: 'All', value: -1 }]}
                            colSpan={4}
                            count={count}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            from
                            SelectProps={{
                                inputProps: {
                                'aria-label': 'rows per page',
                                },
                                native: true,
                            }}
                            onPageChange={handleChangePage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                            labelDisplayedRows= { () => { return `${from}–${to} of ${count !== -1 ? count : `more than ${to}`}`; }}
                            ActionsComponent={TablePaginationActions}
                            />
                        </TableRow>
                        </TableFooter>
                </Table>
            </TableContainer>
        </div>
    )
}

export default MyTableWithPaging
