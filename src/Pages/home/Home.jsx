import { useState, useEffect} from 'react'
import "./home.scss"
import Layout from "../../Layouts";
import Widget from '../../components/widgets/Widget';
import Chart from '../../components/chart/Chart';
import Featured from '../../components/featured/Featured';
import Table from '../../components/table/Table';
import PageHeader from '../../components/PageHeader';
import { getAll } from '../../api/userApi/userApi';

const Home = () => {
    const [userslist, setuserslist] = useState([]);

    useEffect(() => {
        getUSers();
    }, [])
    const getUSers = async () => {
        
        const l = await getAll();
        setuserslist(l.data);
        console.log(userslist);
    }
    return (
        <Layout title="Home">
            <PageHeader header="Dashboard"/>
            <div className="widgets">
                <Widget type="user" />
                <Widget type="order" />
                <Widget type="earning" />
                <Widget type="balance" />
            </div>
            <div className="charts">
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
