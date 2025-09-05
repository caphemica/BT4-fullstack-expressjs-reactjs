import {CrownOutlined} from '@ant-design/icons';
import {Result} from 'antd';
import ProductList  from '../components/ProductList';

const HomePage = () => {
    return (
        <div style={{ padding: 20}}>
            <Result
                icon={<CrownOutlined/>}
                title="JSON Web Token (REact/Node.JS) - iostar.vn"
            />

            <h1>Trang chủ</h1>
            <ProductList category='electronics' />
        </div>
    )
}

export default HomePage;