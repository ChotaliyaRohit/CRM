import CKEditorField from '@/component/commons/CKEditor/CKEditorField'
import InputBox from '@/component/commons/commonInput/Input'
import SelectBox from '@/component/commons/selectbox/selectbox'
import { Button, Checkbox, Collapse, Divider, Form } from 'antd'
import React, { useState } from 'react'
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DefaultColumns } from '@/component/columns/itemGroup/editRowModal/EditRowModal'
import { EditStockItemUnit } from '@/component/columns/itemGroup/editStockItemUnit/EditStockItemUnit'
import { addOpenModal } from '@/redux/features/reduxData'
import { useDispatch } from 'react-redux'

const DetailsTab = () => {
    const { Panel } = Collapse;
      const [itemGroupDefaults, setItemGroupDefaults] = useState<any>([]);
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const dispatch = useDispatch();
  const handleAddDefaults = () => {
    const newRow = {
      key: Date.now(),
      no: itemGroupDefaults.length + 1,
      uom: '',
      conversionfactor: '',
    };
    setItemGroupDefaults([...itemGroupDefaults, newRow]);
  };
    const onInlineEditClick = async () => {
  };
  const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
    setSelectedKeys(selectedRowKeys); // Update controlled state
  };
    const handleEditUnit = (record: any) => {
      dispatch(addOpenModal('taxModalRow'));
    };
  return (
    <>
    <div className='grid grid-cols-2 gap-4 items-start'>
       <div className='flex flex-col gap-4 left-part'>
          <InputBox label="Item Code" name="itemCode" required inputPlaceholder="Item Code" />

        <InputBox label="Item Name" name="itemName" required inputPlaceholder="Item Name" />

        <InputBox label="Item Group" name="itemGroup" required inputPlaceholder="Item Group" />

        <InputBox label="Default Unit of Measure" name="uom" required inputPlaceholder="Nos" />

        <InputBox label="HSN/SAC" name="hsn" required inputPlaceholder="HSN/SAC" />
       </div>

       <div className='grid grid-cols-1 gap-4 right-part'>
            <Checkbox style={{marginTop:"30px"}}>Disabled</Checkbox>

            <Checkbox>Allow Alternate Items</Checkbox>

            <Checkbox>Maintain Stock</Checkbox>

            <Checkbox>Has Variants</Checkbox>

          <InputBox label="Opening Stock" name="openingStock" inputPlaceholder="Opening Stock" />
          <InputBox label="Valuation Rate" name="valuationRate" inputPlaceholder="Valuation Rate" />
          <InputBox label="Standard Selling Rate" name="standardSellingRate" inputPlaceholder="Standard Selling Rate" />

            <Checkbox>Is Fixed Asset</Checkbox>

            <Checkbox>Auto Create Asset on Purchase</Checkbox>

            <Checkbox>Create Grouped Asset</Checkbox>

          <InputBox label="Asset Category" name="assetCategory" inputPlaceholder="Asset Category" />
          <InputBox label="Asset Naming Series" name="assetNamingSeries" inputPlaceholder="Asset Naming Series" />
       </div>
    </div>
    <Divider/>
     {/* Description */}
       <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Description" key="0">
                    <div className='grid grid-cols-1'>
                        <div className=''>
                            <label style={{fontWeight:"600", height:"32px", display:"inline-flex", maxWidth:"100%", alignItems:"center"}}>Description</label>
                            <CKEditorField
                                name="termsContent"
                                label=""
                                placeholder="Write your terms here..."
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2">
                      <InputBox label="Brand" name="Brand" inputPlaceholder="Brand" />
                    </div>

                    </Panel>
                </Collapse>

      <Divider />

      {/* UOM Table Placeholder */}
      <div>
        <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
        {/* Replace this with actual UOM Table component if available */}
                    <Panel header="Unit of Measure" key="0">
                      <p>UOMs</p>
                      <p className='mb-3'>Will Also Apply for Variants</p>
          <CommonTableComponent
            columns={EditStockItemUnit(handleEditUnit)}
            data={itemGroupDefaults} // default rows here
            allowInlineEdit={false}
            onSaveInlineEdit={onInlineEditClick}
            allowRowSelect
            onRowSelect={handleRowSelect}
            selectedRowKeys={selectedKeys}
          />
          <Button className='btn-outline' onClick={handleAddDefaults} style={{ marginTop: 8 }}>Add Row</Button>
                    </Panel>
                </Collapse> 
      </div>
    </>
  )
}

export default DetailsTab