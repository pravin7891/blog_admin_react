import "./list.scss"
import Layout from "../../Layouts";
import Datatable from "../../components/datatable/Datatable";
import PageHeader from '../../components/PageHeader';
import { useTranslation } from "react-i18next";
const List = () => {
    const { t } = useTranslation();
    return (
        <Layout title="Listing">
            <PageHeader header={ t('users.manage') }/>
            <Datatable />
        </Layout>
    )
}

export default List;
