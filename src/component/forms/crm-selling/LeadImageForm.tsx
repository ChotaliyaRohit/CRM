import React from "react";

import {
  Skeleton,
  Form,
  Checkbox,
  Collapse,
  Button,
  Switch,
  Divider,
} from "antd/es";
import InputBox from "@/component/commons/commonInput/Input";
import CommonTableComponent from "@/component/commons/tableComponent/CommonTableComponent";
import { ProductImageDetailsColumns } from "@/component/columns/crm-selling/ProductImageDetailsColumns";
import { DUMMY_PRODUCT_IMAGE_DATA } from "@/dummyData";
import { COMMON_TEXTS } from "@/utils/enums";
import { useSelector } from "react-redux";


const { Panel } = Collapse;
const LeadImageForm: React.FC<any> = ({
  form,
  activePanels,
  onPanelChange,
  disabled,
}: any) => {
  const [selectedKeys, setSelectedKeys] = React.useState<React.Key[]>([]);
 const handleRowSelect = (type: any) => (keys: any) => {
        setSelectedKeys(prev => ({ ...prev, [type]: keys }));
    };
     const { currentPageMode = null } = useSelector((state: any) => state.reduxData);
  return (
    <>
      {/* <div className='basicInfo bg-white shadow-md'> */}
      <div className="basicInfo bg-white ">

        <div className="grid grid-cols-3 gap-4">
          <Skeleton active={true} loading={false}>

          <Form.Item label="Item Image" name="itemImage">
            <Button disabled={disabled}>+ Upload</Button>
          </Form.Item>
            <InputBox
              label="Description"
              name="description"
              inputPlaceholder="description"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={false}
            />

           
          </Skeleton>
        </div>
      </div>

   <CommonTableComponent
    selectedRowKeys={selectedKeys}
       onRowSelect={handleRowSelect}
       columns={ProductImageDetailsColumns()} data={DUMMY_PRODUCT_IMAGE_DATA}
       allowInlineEdit={currentPageMode !== COMMON_TEXTS.VIEW && true}
       allowRowSelect={true} // Enable row selection
   />
    </>
  );
};

export default LeadImageForm;
