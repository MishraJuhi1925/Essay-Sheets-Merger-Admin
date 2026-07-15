import React, { useMemo, useState } from 'react';
import { EyeOutlined, DownloadOutlined, CloudDownloadOutlined } from '@ant-design/icons';
import { Table, Button, Space, Typography, message, Tooltip } from 'antd';

const { Link } = Typography;

import finalData from '../../showcase/final.json';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const DataTable = ({ district, schoolCode, barcode }) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  // Filtering Logic based on props
  const filteredData = useMemo(() => {
    const dataWithKeys = finalData.map(item => ({ ...item, key: item.id }));
    
    return dataWithKeys.filter(item => {
      if (barcode) {
        const searchVal = barcode.toLowerCase();
        const matchRef = item.ref_no && item.ref_no.toLowerCase().includes(searchVal);
        const matchMeta = item.meta_detail && item.meta_detail.toLowerCase().includes(searchVal);
        return matchRef || matchMeta;
      }
      return true;
    });
  }, [barcode]);

  const onSelectChange = (newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const columns = [
    {
      title: 'File No',
      dataIndex: 'ref_no',
      key: 'ref_no',
      sorter: (a, b) => a.ref_no.localeCompare(b.ref_no),
    },
    {
      title: 'Total Pages',
      dataIndex: 'total_pages',
      key: 'total_pages',
    },
    {
      title: 'Meta Detail',
      dataIndex: 'meta_detail',
      key: 'meta_detail',
      render: (text) => (
        <Tooltip title={text} placement="topLeft">
          <div style={{ maxWidth: 300, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {text || '-'}
          </div>
        </Tooltip>
      ),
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
            href={record.path} 
            target="_blank"
          >
            View
          </Button>
          <Button 
            icon={<DownloadOutlined />} 
            href={record.path} 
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
      
      for (const row of rows) {
        try {
          const response = await fetch(row.path);
          const blob = await response.blob();
          zip.file(`${row.ref_no}.pdf`, blob);
        } catch (err) {
          console.warn(`Could not fetch PDF for ${row.ref_no}`, err);
        }
      }
      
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
