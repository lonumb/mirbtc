import { BrowserRouter as Router, useRoutes } from 'react-router-dom';
import { Layout } from 'antd';
import AppHeader from '@/pages/layout/header';
import { routes } from './routeConfig';

const { Content } = Layout;

// 路由组件,用于拦截授权等
function AppRouter() {
    return useRoutes(routes);
}

const App = () => (
    <Router>
        <Layout style={{ minHeight: '100vh' }}>
            <AppHeader />
            <Content>
                <AppRouter />
            </Content>
        </Layout>
    </Router>
);

export default App;
