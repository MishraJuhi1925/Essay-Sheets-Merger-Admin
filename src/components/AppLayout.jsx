import React, { useState } from 'react';
import { Layout, Typography, Button } from 'antd';
import { LogoutOutlined } from '@ant-design/icons';
import StatCards from './StatCards';
import FilterToolbar from './FilterToolbar';
import DataTable from './DataTable';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

const AppLayout = ({ onLogout }) => {
  const [draftDistrict, setDraftDistrict] = useState(null);
  const [draftSchoolCode, setDraftSchoolCode] = useState(null);
  const [appliedDistrict, setAppliedDistrict] = useState(null);
  const [appliedSchoolCode, setAppliedSchoolCode] = useState(null);
  const [selectedBarcode, setSelectedBarcode] = useState(null);

  const handleSearchClick = () => {
    setAppliedDistrict(draftDistrict);
    setAppliedSchoolCode(draftSchoolCode);
    setSelectedBarcode(null);
  };

  return (
    <Layout className="app-layout">
      <Header className="custom-header">
        <div className="header-left" style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          <Text strong style={{ fontSize: '18px', color: '#1f1f1f', letterSpacing: '0.5px' }}>Hello, Admin</Text>
        </div>
        
        <div className="header-center" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Title level={5} style={{ margin: 0, color: '#389e0d', fontWeight: 700, letterSpacing: '1px', textAlign: 'center' }}>
            ESSAY SHEETS MERGER
          </Title>
        </div>

        <div className="header-right" style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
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
            draftDistrict={draftDistrict}
            setDraftDistrict={setDraftDistrict}
            draftSchoolCode={draftSchoolCode}
            setDraftSchoolCode={setDraftSchoolCode}
            selectedBarcode={selectedBarcode}
            setSelectedBarcode={setSelectedBarcode}
            onSearchClick={handleSearchClick}
          />
          
          <div style={{ marginTop: '24px' }}>
            {/* Data Table */}
            <DataTable 
              district={appliedDistrict}
              schoolCode={appliedSchoolCode}
              barcode={selectedBarcode}
            />
          </div>
        </div>
      </Content>

      <Footer style={{ textAlign: 'center', color: '#8c8c8c', padding: '24px 50px 48px' }}>
        Dashboard Portal © 2026
      </Footer>
    </Layout>
  );
};

export default AppLayout;
