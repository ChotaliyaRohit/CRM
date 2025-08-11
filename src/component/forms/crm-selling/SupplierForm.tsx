import React from "react";
import {
  countryOptions,
} from "@/utils/constant";
import {
  Skeleton,
  Collapse,
} from "antd/es";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import {
  UserIcon,
} from "@/utils/icons/icons";

const { Panel } = Collapse;
const SupplierForm: React.FC<any> = ({
  form,
  activePanels,
  onPanelChange,
  disabled,
}: any) => {
  // Function to handle primary checkbox change for contacts
  const handlePrimaryContactChange = (changedIndex: number) => {
    const currentContacts = form.getFieldValue("contacts");
    const updatedContacts = currentContacts.map(
      (contact: any, index: number) => ({
        ...contact,
        isPrimary: index === changedIndex, // Set true for the clicked one, false for others
      })
    );
    form.setFieldsValue({ contacts: updatedContacts });
  };

  return (
    <>
      {/* <div className='basicInfo bg-white shadow-md'> */}
      <div className="basicInfo bg-white ">
      
        <div className="grid grid-cols-3 gap-4">
          <Skeleton active={true} loading={false}>
            <InputBox
              label="Supplier Name"
              name="supplierName"
              inputPlaceholder="Enter Supplier Name"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={false}
              required={true}
            />
            <InputBox
              label="GSTIN"
              name="gstin"
              inputPlaceholder="Enter GSTIN"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={false}
              
            />

            <SelectBox
              disabled={disabled}
              label="Country"
              name="country"
              keyField="value"
              valueField="label"
              selectOptions={countryOptions}
              selectPlaceholder="India"
            />
            <InputBox
              disabled={disabled}
              label="Supplier Details"
              name="supplierDetails"
              inputPlaceholder="Enter Supplier Details"
              validateAsNumber={false}
              validateAsString
              max={100}
              isTextArea
            />
            <InputBox
              label="Website"
              name="website"
              inputPlaceholder="Enter Website"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={false}
              
            />

          </Skeleton>
        </div>
      </div>
    </>
  );
};

export default SupplierForm;
