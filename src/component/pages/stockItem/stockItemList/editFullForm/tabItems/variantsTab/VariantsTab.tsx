import React, { useState } from 'react';
import { Button, Collapse, Form } from 'antd';
import InputBox from '@/component/commons/commonInput/Input';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { addOpenModal } from '@/redux/features/reduxData';
import { useDispatch } from 'react-redux';

const VariantsTab = () => {
  const dispatch = useDispatch();
  const [variantAttributes, setVariantAttributes] = useState<any[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const handleAddRow = () => {
    const newRow = {
      key: Date.now(),
      no: variantAttributes.length + 1,
      attribute: '',
      attributeValue: ''
    };
    setVariantAttributes([...variantAttributes, newRow]);
  };

  const handleEdit = () => {
    dispatch(addOpenModal('variantRowModal'));
  };

  const columns = [
    { title: 'No', dataIndex: 'no', key: 'no' },
    { title: 'Attribute', dataIndex: 'attribute', key: 'attribute' },
    { title: 'Attribute Value', dataIndex: 'attributeValue', key: 'attributeValue' }
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-4">
        <InputBox label="Variants Based On" name="variantsBasedOn" inputPlaceholder="Item Attribute" />
      </div>

      <Collapse className="mt-5 mb-3" defaultActiveKey={['1']}>
        <Collapse.Panel header="Variant Attributes" key="1">
          <CommonTableComponent
            columns={columns}
            data={variantAttributes}
            allowInlineEdit={false}
            allowRowSelect
            onRowSelect={(keys) => setSelectedKeys(keys)}
            selectedRowKeys={selectedKeys}
          />
          <Button type="dashed" onClick={handleAddRow} style={{ marginTop: 8 }}>
            Add Row
          </Button>
        </Collapse.Panel>
      </Collapse>
    </>
  );
};

export default VariantsTab;
