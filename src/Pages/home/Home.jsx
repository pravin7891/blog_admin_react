import { useState, useEffect} from 'react'
import "./home.scss"
import Layout from "../../Layouts";
import Widget from '../../components/widgets/Widget';
import Chart from '../../components/chart/Chart';
import Featured from '../../components/featured/Featured';
import Table from '../../components/table/Table';
import PageHeader from '../../components/PageHeader';
import { getAll } from '../../api/userApi/userApi';
import { Box, Grid, Paper  } from '@mui/material';
import { useTranslation } from "react-i18next";

const Home = () => {
    const [userslist, setuserslist] = useState([]);
    const { t } = useTranslation();
    useEffect(() => {
        getUSers();
    }, [])
    const getUSers = async () => {
        
        // const l = await getAll();
        // setuserslist(l.data);
        console.log(userslist);
    }
    return (
        <Layout title="Home">
            <PageHeader header={t('dashboard.header')}/>
            <div className="widgets">
                <Grid container>
                    <Grid item xs={12} sm={6} md={3}>
                        <Widget type="user" />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Widget type="order" />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Widget type="earning" />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Widget type="balance" />
                    </Grid>
                </Grid>
            </div>
            <div className="charts" style={{display:'none'}}>
                <Featured />
                <Chart />
            </div>
            <div className="listContainer">
                <div className="listTitle">Latest Transactions</div>
                <Table rows={userslist} />
            </div>
        </Layout>
    )
}

export default Home;
