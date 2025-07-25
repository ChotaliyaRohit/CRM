import React, { useState } from 'react';
import { Button } from 'antd';
import InputBox from '@/component/commons/commonInput/Input';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

const ReservationTab = () => {
  const [warehouseData, setWarehouseData] = useState<any[]>([]);
  const [taxData, setTaxData] = useState<any[]>([]);
  const [selectedWarehouseKeys, setSelectedWarehouseKeys] = useState<React.Key[]>([]);
  const [selectedTaxKeys, setSelectedTaxKeys] = useState<React.Key[]>([]);

  const warehouseColumns = [
    {
      title: 'No',
      dataIndex: 'index',
      render: (_: any, __: any, index: number) => index + 1,
    },
    { title: 'Department', dataIndex: 'department' },
    { title: 'Warehouse', dataIndex: 'warehouse' },
    { title: 'Reserved Qty', dataIndex: 'reservedQty' },
    { title: 'Actual Qty', dataIndex: 'actualQty' },
  ];

  const taxColumns = [
    {
      title: 'No',
      dataIndex: 'index',
      render: (_: any, __: any, index: number) => index + 1,
    },
    { title: 'Item Tax Template', dataIndex: 'itemTaxTemplate' },
    { title: 'Tax Category', dataIndex: 'taxCategory' },
    { title: 'Valid from', dataIndex: 'validFrom' },
    { title: 'Minimum Net Rate', dataIndex: 'minNetRate' },
  ];

  const handleAddWarehouseRow = () => {
    setWarehouseData([
      ...warehouseData,
      {
        department: '',
        warehouse: '',
        reservedQty: '',
        actualQty: '',
      },
    ]);
  };

  const handleAddTaxRow = () => {
    setTaxData([
      ...taxData,
      {
        itemTaxTemplate: '',
        taxCategory: '',
        validFrom: '',
        minNetRate: '',
      },
    ]);
  };

  return (
    <>
      <InputBox label="Default Warehouse" name="defaultWarehouse" />
      <InputBox label="Reserved Quantity" name="reservedQuantity" />

      <div style={{ marginTop: 20 }}>
        <h3>Warehouse Reservation</h3>
        <CommonTableComponent
          columns={warehouseColumns}
          data={warehouseData}
          allowInlineEdit={false}
          allowRowSelect
          onRowSelect={(keys) => setSelectedWarehouseKeys(keys)}
          selectedRowKeys={selectedWarehouseKeys}
        />
        <Button type="dashed" onClick={handleAddWarehouseRow} style={{ marginTop: 10 }}>
          Add Row
        </Button>
      </div>

      <div style={{ marginTop: 30 }}>
        <h3>Item Tax</h3>
        <CommonTableComponent
          columns={taxColumns}
          data={taxData}
          allowInlineEdit={false}
          allowRowSelect
          onRowSelect={(keys) => setSelectedTaxKeys(keys)}
          selectedRowKeys={selectedTaxKeys}
        />
        <Button type="dashed" onClick={handleAddTaxRow} style={{ marginTop: 10 }}>
          Add Row
        </Button>
      </div>
    </>
  );
};

export default ReservationTab;
