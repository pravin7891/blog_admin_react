import "./list.scss"
import Layout from "../../Layouts";
import Datatable from "../../components/datatable/Datatable";
import PageHeader from '../../components/PageHeader';

const List = () => {
    return (
        <Layout title="Listing">
            <PageHeader header="User Management"/>
            <Datatable />
        </Layout>
    )
}

export default List;
