import React, { useState } from 'react';
import { Button, Form } from 'antd';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

const TaxTab = () => {
  const [taxRows, setTaxRows] = useState<any[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const handleAddRow = () => {
    const newRow = {
      key: Date.now(),
      itemTaxTemplate: '',
      taxCategory: '',
      validFrom: '',
      minNetRate: '',
      maxNetRate: ''
    };
    setTaxRows([...taxRows, newRow]);
  };

  const taxColumns = [
    { title: 'Item Tax Template', dataIndex: 'itemTaxTemplate', key: 'itemTaxTemplate' },
    { title: 'Tax Category', dataIndex: 'taxCategory', key: 'taxCategory' },
    { title: 'Valid From', dataIndex: 'validFrom', key: 'validFrom' },
    { title: 'Minimum Net Rate', dataIndex: 'minNetRate', key: 'minNetRate' },
    { title: 'Maximum Net Rate', dataIndex: 'maxNetRate', key: 'maxNetRate' }
  ];

  return (
    <>
      <CommonTableComponent
        columns={taxColumns}
        data={taxRows}
        allowInlineEdit={false}
        allowRowSelect
        onRowSelect={(keys) => setSelectedKeys(keys)}
        selectedRowKeys={selectedKeys}
      />
      <Button type="dashed" onClick={handleAddRow} style={{ marginTop: 8 }}>
        Add Row
      </Button>
    </>
  );
};

export default TaxTab;
