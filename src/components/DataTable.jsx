import React, { useMemo, useState } from 'react';
import { Table, Button, Space, Typography, message } from 'antd';
import { EyeOutlined, DownloadOutlined, CloudDownloadOutlined } from '@ant-design/icons';

const { Link } = Typography;

import { allData } from '../utils/mockData';
import pdfFile from '../../barcode.pdf';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const DataTable = ({ district, schoolCode, barcode }) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  // Filtering Logic based on props
  const filteredData = useMemo(() => {
    // Show no data initially until a search is performed
    if (!district && !schoolCode && !barcode) {
      return [];
    }

    return allData.filter(item => {
      const matchDistrict = district ? item.district.toLowerCase() === district.toLowerCase() : true;
      const matchCode = schoolCode ? item.code === schoolCode : true;
      const matchBarcode = barcode ? item.barcode === barcode : true;
        
      return matchDistrict && matchCode && matchBarcode;
    });
  }, [district, schoolCode, barcode]);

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
      title: 'Barcode',
      dataIndex: 'barcode',
      key: 'barcode',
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
            href={pdfFile} 
            target="_blank"
          >
            View
          </Button>
          <Button 
            icon={<DownloadOutlined />} 
            href={pdfFile} 
            target="_blank" 
            download
          >
            Download
          </Button>
        </Space>
      ),
    }
  ];

  const generateZip = async (rows, zipName) => {
    const hide = message.loading(`Preparing ${zipName}...`, 0);
    try {
      const zip = new JSZip();
      
      const response = await fetch(pdfFile);
      const blob = await response.blob();
      
      rows.forEach(row => {
        zip.file(`${row.barcode}.pdf`, blob);
      });
      
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, zipName);
      hide();
      message.success(`${zipName} downloaded successfully!`);
    } catch (error) {
      console.error(error);
      hide();
      message.error('Failed to generate ZIP file.');
    }
  };

  const handleDownloadSelected = () => {
    if (selectedRowKeys.length === 0) return;
    const selectedRows = filteredData.filter(item => selectedRowKeys.includes(item.key));
    generateZip(selectedRows, 'Selected_Documents.zip');
  };

  const handleDownloadAll = () => {
    if (filteredData.length === 0) return;
    generateZip(filteredData, 'All_Documents.zip');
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
