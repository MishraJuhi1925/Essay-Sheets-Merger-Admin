import React, { useMemo, useState } from 'react';
import { Table, Button, Space, Typography, message } from 'antd';
import { EyeOutlined, DownloadOutlined, CloudDownloadOutlined } from '@ant-design/icons';

const { Link } = Typography;

// Mock Data Generation
const generateData = () => {
  const data = [];
  const districts = ['Patna', 'Gaya', 'Muzaffarpur'];
  for (let i = 1; i <= 50; i++) {
    const district = districts[Math.floor(Math.random() * districts.length)];
    const prefix = district === 'Patna' ? 'PTN' : district === 'Gaya' ? 'GYA' : 'MZP';
    data.push({
      key: i.toString(),
      district: district,
      code: `${prefix}-00${(i % 5) + 1}`,
      barcode1: `BC1-${10000 + i * 7}`,
      barcode2: `BC2-${90000 - i * 3}`,
      pdfUrl: `https://example.com/downloads/school-${i}-report.pdf`,
    });
  }
  return data;
};

const allData = generateData();

const DataTable = ({ district, schoolCode, searchText }) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  // Filtering Logic based on props
  const filteredData = useMemo(() => {
    return allData.filter(item => {
      const matchDistrict = district ? item.district.toLowerCase() === district.toLowerCase() : true;
      const matchCode = schoolCode ? item.code === schoolCode : true;
      const matchSearch = searchText 
        ? item.code.toLowerCase().includes(searchText.toLowerCase()) || 
          item.barcode1.toLowerCase().includes(searchText.toLowerCase()) ||
          item.barcode2.toLowerCase().includes(searchText.toLowerCase())
        : true;
        
      return matchDistrict && matchCode && matchSearch;
    });
  }, [district, schoolCode, searchText]);

  const onSelectChange = (newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const columns = [
    {
      title: 'District',
      dataIndex: 'district',
      key: 'district',
      sorter: (a, b) => a.district.localeCompare(b.district),
    },
    {
      title: 'School Code',
      dataIndex: 'code',
      key: 'code',
      sorter: (a, b) => a.code.localeCompare(b.code),
    },
    {
      title: 'Barcode-1',
      dataIndex: 'barcode1',
      key: 'barcode1',
    },
    {
      title: 'Barcode-2',
      dataIndex: 'barcode2',
      key: 'barcode2',
    },
    {
      title: 'Action',
      key: 'action',
      align: 'center',
      render: (_, record) => (
        <Space size="middle" style={{ display: 'flex', justifyContent: 'center' }}>
          <Button 
            type="primary" 
            ghost 
            icon={<EyeOutlined />} 
            href={record.pdfUrl} 
            target="_blank"
          >
            View
          </Button>
          <Button 
            icon={<DownloadOutlined />} 
            href={record.pdfUrl} 
            target="_blank" 
            download
          >
            Download
          </Button>
        </Space>
      ),
    }
  ];

  const handleDownloadSelected = () => {
    message.success(`Downloading ${selectedRowKeys.length} selected file(s)...`);
  };

  const handleDownloadAll = () => {
    message.success(`Downloading all ${filteredData.length} file(s)...`);
  };

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', gap: '8px', width: '100%' }}>
        <Button 
          style={{ flex: 1, overflow: 'hidden' }}
          type="primary" 
          size="middle"
          icon={<DownloadOutlined />} 
          disabled={selectedRowKeys.length === 0}
          onClick={handleDownloadSelected}
        >
          Selected ({selectedRowKeys.length})
        </Button>
        <Button 
          style={{ flex: 1, overflow: 'hidden' }}
          size="middle"
          icon={<DownloadOutlined />} 
          disabled={filteredData.length === 0}
          onClick={handleDownloadAll}
        >
          All ({filteredData.length})
        </Button>
      </div>
      <Table 
        rowSelection={rowSelection} 
        columns={columns} 
        dataSource={filteredData} 
        pagination={{ 
          defaultPageSize: 10,
          showSizeChanger: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`
        }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default DataTable;
