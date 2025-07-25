import React, { useState } from 'react';
import { Button, Checkbox, Collapse, Divider, Form } from 'antd';
import InputBox from '@/component/commons/commonInput/Input';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { EditStockItemUnit } from '@/component/columns/itemGroup/editStockItemUnit/EditStockItemUnit';
import { addOpenModal } from '@/redux/features/reduxData';
import { useDispatch } from 'react-redux';

const InventoryTab = () => {
  const { Panel } = Collapse;
  const dispatch = useDispatch();

  const [barcodesData, setBarcodesData] = useState<any[]>([]);
  const [reorderData, setReorderData] = useState<any[]>([]);
  const [selectedBarcodeKeys, setSelectedBarcodeKeys] = useState<React.Key[]>([]);
  const [selectedReorderKeys, setSelectedReorderKeys] = useState<React.Key[]>([]);

  const handleAddRow = (type: 'barcodes' | 'reorder') => {
    const newRow = {
      key: Date.now(),
      no: (type === 'barcodes' ? barcodesData.length : reorderData.length) + 1,
      uom: '',
    };
    if (type === 'barcodes') {
      setBarcodesData([...barcodesData, newRow]);
    } else {
      setReorderData([...reorderData, newRow]);
    }
  };

  const handleEdit = () => {
    dispatch(addOpenModal('editRowModal'));
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid grid-cols-1 gap-4">
          <InputBox label="Shelf Life in Days" name="shelfLife" inputPlaceholder="Shelf Life" />
          <InputBox label="End of Life" name="endOfLife" inputPlaceholder="End of Life" />
          <InputBox label="Default Material Request Type" name="defaultMaterialRequest" inputPlaceholder="Material Request Type" />
          <InputBox label="Valuation Method" name="valuationMethod" inputPlaceholder="Valuation Method" />
        </div>
        <div className="grid grid-cols-1 gap-4">
          <InputBox label="Warranty Period (in days)" name="warrantyPeriod" inputPlaceholder="Warranty Period" />
          <InputBox label="Weight Per Unit" name="weightPerUnit" inputPlaceholder="Weight Per Unit" />
          <InputBox label="Weight UOM" name="weightUOM" inputPlaceholder="Weight UOM" />
          <Form.Item name="allowNegativeStock" valuePropName="checked">
            <Checkbox>Allow Negative Stock</Checkbox>
          </Form.Item>
        </div>
      </div>

      <Divider />

      {/* Barcodes Section */}
      <Collapse className="mt-5 mb-3" defaultActiveKey={['1']}>
        <Panel header="Barcodes" key="1">
          <CommonTableComponent
            columns={EditStockItemUnit(handleEdit)}
            data={barcodesData}
            allowInlineEdit={false}
            allowRowSelect
            onRowSelect={(keys) => setSelectedBarcodeKeys(keys)}
            selectedRowKeys={selectedBarcodeKeys}
          />
          <Button type="dashed" onClick={() => handleAddRow('barcodes')} style={{ marginTop: 8 }}>
            Add Row
          </Button>
        </Panel>
      </Collapse>

      {/* Auto Reorder Section */}
      <Collapse className="mt-5 mb-3" defaultActiveKey={['2']}>
        <Panel header="Auto Re-order" key="2">
          <CommonTableComponent
            columns={EditStockItemUnit(handleEdit)} // Replace with actual reorder columns
            data={reorderData}
            allowInlineEdit={false}
            allowRowSelect
            onRowSelect={(keys) => setSelectedReorderKeys(keys)}
            selectedRowKeys={selectedReorderKeys}
          />
          <Button type="dashed" onClick={() => handleAddRow('reorder')} style={{ marginTop: 8 }}>
            Add Row
          </Button>
        </Panel>
      </Collapse>

      {/* Serial Nos and Batches */}
      <Collapse className="mt-5 mb-3" defaultActiveKey={['3']}>
        <Panel header="Serial Nos and Batches" key="3">
          <Form.Item name="hasBatchNo" valuePropName="checked">
            <Checkbox>Has Batch No</Checkbox>
          </Form.Item>
          <Form.Item name="hasSerialNo" valuePropName="checked">
            <Checkbox>Has Serial No</Checkbox>
          </Form.Item>
        </Panel>
      </Collapse>
    </>
  );
};

export default InventoryTab;
