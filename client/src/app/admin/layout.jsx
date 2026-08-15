"use client";
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import React, { useState } from 'react';
import { Layout, Menu, Avatar, Dropdown, ConfigProvider, Input, Badge } from 'antd';
import { 
  DashboardOutlined, 
  AppstoreAddOutlined, 
  ShoppingOutlined, 
  TagsOutlined, 
  OrderedListOutlined, 
  TeamOutlined,
  LogoutOutlined,
  SearchOutlined,
  BellOutlined,
  UserOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

// Elegant Theme
const theme = {
  token: {
    colorPrimary: '#1a1a1a',
    colorBgBase: '#ffffff',
    colorBgContainer: '#ffffff',
    colorBgLayout: '#F8F7F4',
    colorTextBase: '#1a1a1a',
    borderRadius: 8,
    fontFamily: '"Inter", sans-serif',
    controlHeight: 40,
  },
  components: {
    Menu: {
      itemBg: '#ffffff',
      itemSelectedBg: '#F8F7F4',
      itemSelectedColor: '#1a1a1a',
      itemHoverBg: '#F8F7F4',
      itemHoverColor: '#1a1a1a',
    },
    Card: {
      borderRadiusLG: 16,
      boxShadowTertiary: '0 4px 20px rgba(0,0,0,0.03)',
    },
    Table: {
      headerBg: '#ffffff',
      headerColor: '#666666',
      rowHoverBg: '#F8F7F4',
      borderRadius: 12,
    }
  }
};

const AdminLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';

  React.useEffect(() => {
    if (isLoginPage) {
      return;
    }

    const token = localStorage.getItem('adminToken') || localStorage.getItem('adminKey');
    if (!token) {
      router.push('/login?redirect=/admin');
    }
  }, [isLoginPage, router]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminKey');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('authChange'));
    router.push('/login');
  };

  const menuItems = [
    {
      key: '/admin',
      icon: <DashboardOutlined />,
      label: <Link href="/admin">Dashboard</Link>,
    },
    {
      key: '/admin/users',
      icon: <TeamOutlined />,
      label: <Link href="/admin/users">Users List</Link>,
    },
    {
      key: '/admin/products',
      icon: <ShoppingOutlined />,
      label: <Link href="/admin/products">Products List</Link>,
    },
    {
      key: '/admin/products/add',
      icon: <AppstoreAddOutlined />,
      label: <Link href="/admin/products/add">Add Product</Link>,
    },
    {
      key: '/admin/categories/add',
      icon: <TagsOutlined />,
      label: <Link href="/admin/categories/add">Add Category</Link>,
    },
    {
      key: '/admin/orders',
      icon: <OrderedListOutlined />,
      label: <Link href="/admin/orders">Orders List</Link>,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: <span onClick={handleLogout} className="w-full block">Logout</span>,
      danger: true,
    },
  ];

  const profileMenu = {
    items: [
      { key: 'profile', label: 'Admin Profile' },
      { type: 'divider' },
      { key: 'logout', label: <span onClick={handleLogout}>Logout</span>, danger: true },
    ]
  };

  if (isLoginPage) {
    return children;
  }

  return (
    <ConfigProvider theme={theme}>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider 
          trigger={null} 
          collapsible 
          collapsed={collapsed}
          breakpoint="lg"
          onBreakpoint={(broken) => {
            setCollapsed(broken);
          }}
          theme="light"
          style={{
            borderRight: '1px solid #f0f0f0',
            boxShadow: '2px 0 8px rgba(0,0,0,0.01)',
            zIndex: 10
          }}
          width={260}
        >
          <div className="h-20 flex items-center justify-center border-b border-gray-100">
            <Link href="/admin" className="text-xl font-serif tracking-widest font-bold text-black uppercase">
              {collapsed ? 'ZY' : 'ZYRA'}
            </Link>
          </div>

          {/* Unified Sidebar Navigation List */}
          <div className="p-4">
            <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 px-3 mb-2">Main Menu</p>
            <Menu
              mode="inline"
              selectedKeys={[pathname]}
              items={menuItems}
              style={{ borderRight: 0 }}
            />
          </div>
        </Sider>
        
        <Layout>
          <Header 
            style={{ 
              padding: '0 24px', 
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
              position: 'sticky',
              top: 0,
              zIndex: 9
            }}
          >
            <div className="flex items-center">
              <button 
                onClick={() => setCollapsed(!collapsed)}
                className="text-gray-500 hover:text-black transition-colors mr-6 text-lg cursor-pointer"
              >
                {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              </button>
              
              <Input 
                placeholder="Search products, orders..." 
                prefix={<SearchOutlined className="text-gray-400" />}
                className="hidden md:flex w-64 rounded-full bg-gray-50 border-transparent hover:border-gray-200 focus:border-black"
              />
            </div>

            <div className="flex items-center space-x-6">
              <Badge count={3} size="small">
                <BellOutlined className="text-xl text-gray-600 hover:text-black cursor-pointer" />
              </Badge>
              <Dropdown menu={profileMenu} trigger={['click']} placement="bottomRight">
                <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                  <Avatar icon={<UserOutlined />} className="bg-black" />
                  <div className="hidden md:block text-sm">
                    <p className="font-semibold text-black leading-none">Admin User</p>
                    <p className="text-xs text-gray-500 mt-1">Super Admin</p>
                  </div>
                </div>
              </Dropdown>
            </div>
          </Header>
          
          <Content style={{ padding: '32px 24px', maxWidth: 1400, margin: '0 auto', width: '100%' }}>
            {children}
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default AdminLayout;
