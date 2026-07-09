import React, { useState } from 'react';
import { Layout, Typography, Button } from 'antd';
import { LogoutOutlined } from '@ant-design/icons';
import StatCards from './StatCards';
import FilterToolbar from './FilterToolbar';
import DataTable from './DataTable';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

const AppLayout = ({ onLogout }) => {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [selectedSchoolCode, setSelectedSchoolCode] = useState(null);
  const [searchText, setSearchText] = useState('');

  return (
    <Layout className="app-layout">
      <Header style={{ 
        display: 'flex',
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '0 40px', 
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0,0,0,0.04)',
        boxShadow: '0 4px 30px rgba(0,0,0,0.02)'
      }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          <Text strong style={{ fontSize: '18px', color: '#1f1f1f', letterSpacing: '0.5px' }}>Hello, Admin</Text>
        </div>
        
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <Title level={4} style={{ marginBottom: 0, color: '#389e0d', fontWeight: 700, letterSpacing: '1px' }}>
            ESSAY SHEETS MERGER
          </Title>
        </div>

        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="primary" danger icon={<LogoutOutlined />} onClick={onLogout}>
            Logout
          </Button>
        </div>
      </Header>
      
      <Content className="main-content">
        {/* Top 3 Cards */}
        <div className="animate-fade-in">
          <StatCards />
        </div>
        
        <div className="animate-fade-in delay-1" style={{ 
          marginTop: '32px', 
          background: '#fff', 
          padding: '32px', 
          borderRadius: '16px', 
          boxShadow: '0 8px 40px rgba(0,0,0,0.04)',
          border: '1px solid rgba(0,0,0,0.02)'
        }}>
          {/* Toolbar containing filters and search */}
          <FilterToolbar 
            selectedDistrict={selectedDistrict}
            setSelectedDistrict={setSelectedDistrict}
            selectedSchoolCode={selectedSchoolCode}
            setSelectedSchoolCode={setSelectedSchoolCode}
            onSearch={setSearchText}
          />
          
          <div style={{ marginTop: '24px' }}>
            {/* Data Table */}
            <DataTable 
              district={selectedDistrict}
              schoolCode={selectedSchoolCode}
              searchText={searchText}
            />
          </div>
        </div>
      </Content>

      <Footer style={{ textAlign: 'center', color: '#8c8c8c', padding: '24px 50px 48px' }}>
        Dashboard Portal ©{new Date().getFullYear()} Designed with Premium React UI
      </Footer>
    </Layout>
  );
};

export default AppLayout;
