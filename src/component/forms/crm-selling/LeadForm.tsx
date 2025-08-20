import React from "react";
import {
  leadStatusOptions,
  leadTypeOptions,
  industryOptions,
  marketSegmentOptions,
  requirementTypeOptions,
  assignToOptions,
  leadTempratureOptions,
  countryOptions,
} from "@/utils/constant";
import {
  Skeleton,
  Collapse,
} from "antd/es";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import {
  LocationIcon,
  UserIcon,
} from "@/utils/icons/icons";
import { useSelector } from "react-redux";

const { Panel } = Collapse;
const LeadForm: React.FC<any> = ({
  form,
  activePanels,
  onPanelChange,
  disabled,
  setRequirementType,
  requirementType,
}: any) => {

  // Function to handle primary checkbox change for contacts

  return (
    <>
      {/* <div className='basicInfo bg-white shadow-md'> */}
      <div className="basicInfo bg-white ">
        <h2 className="flex items-center gap-2 mb-6">
          <span className="text-white">{UserIcon}</span>
          Series
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <Skeleton active={true} loading={false}>
            <InputBox
              label="Series"
              name="series"
              inputPlaceholder="CRM-LEAD-YYYY"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={disabled}
            />
            <SelectBox
              disabled={disabled}
              label="Lead Type"
              name="leadType"
              keyField="value"
              valueField="label"
              selectOptions={leadTypeOptions}
              selectPlaceholder="Select Lead Type"
            />
            <InputBox
              label="Source Attribute"
              name="sourceAttribute"
              inputPlaceholder="Source Attribute"
              max={50}
              disabled={disabled}
            />
            <SelectBox
              label="Lead Owner"
              name="leadOwner"
              keyField="value"
              valueField="label"
              required={true}
              selectOptions={[
                { value: "Height", label: "height" },
                { value: "Weight", label: "weight" },
              ]}
              selectPlaceholder="Select Creator"
              disabled={disabled}
            />
            <InputBox
              disabled={disabled}
              label="Source"
              name="source"
              inputPlaceholder="Source"
              validateAsNumber={false}
              validateAsString
              max={100}
            />
            <SelectBox
              disabled={disabled}
              label="Status"
              name="status"
              keyField="value"
              valueField="label"
              required
              selectOptions={leadStatusOptions}
              selectPlaceholder="Select Status"
            />
            <InputBox
              label="Description"
              name="description"
              inputPlaceholder="CRM-LEAD-YYYY"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={disabled}
            />
            <SelectBox
              disabled={disabled}
              label="Requirement Type"
              name="requirementType"
              keyField="value"
              valueField="label"
              selectOptions={requirementTypeOptions}
              selectPlaceholder="Select Requirement Type"
              mode="multiple"
              selectDefaultValue={requirementType}
              handleMultiSelectChange={(value: any) => {
                setRequirementType(value)
              }}
            />
            <SelectBox
              disabled={disabled}
              label="Assign To"
              name="assignTo"
              keyField="value"
              valueField="label"
              selectOptions={assignToOptions}
              selectPlaceholder="Select Assign To"
            />
            <SelectBox
              disabled={disabled}
              label="Lead Temperature"
              name="leadTemperature"
              keyField="value"
              valueField="label"
              selectOptions={leadTempratureOptions}
              selectPlaceholder="Select Lead Temperature"
            />
          </Skeleton>
        </div>
      </div>


      <div className="basicInfo qualification bg-white shadow-md mt-6">
        <h2 className="flex items-center gap-2 mb-6">
          <span className="text-white">{LocationIcon}</span>
          Customer Details
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <Skeleton active={true} loading={false}>
            {/* Customer Name */}
            <InputBox
              disabled={disabled}
              label="Customer Name"
              name="customerName"
              inputPlaceholder="Customer Name"
              validateAsNumber={false}
              validateAsString={true}
              max={100}
            />
            <SelectBox
              disabled={disabled}
              label="Industry"
              name="industry"
              keyField="value"
              valueField="label"
              selectOptions={industryOptions}
              selectPlaceholder="Select Industry"
            />
            <InputBox
              disabled={disabled}
              label="City"
              name="city"
              inputPlaceholder="City"
              validateAsNumber={false}
              validateAsString={true}
              max={50}
            />
            <SelectBox
              disabled={disabled}
              label="No. Of Employees"
              name="noOfEmployees"
              keyField="value"
              valueField="label"
              selectOptions={marketSegmentOptions}
              selectPlaceholder="Select Employees"
            />
            <SelectBox
              disabled={disabled}
              label="Market Segment"
              name="marketSegment"
              keyField="value"
              valueField="label"
              selectOptions={marketSegmentOptions}
              selectPlaceholder="Select Market Segment"
            />
            <InputBox
              disabled={disabled}
              label="State"
              name="state"
              inputPlaceholder="State"
              validateAsNumber={false}
              validateAsString={true}
              max={50}
            />
            <InputBox
              disabled={disabled}
              label="Annual Revenue"
              name="annualRevenue"
              inputPlaceholder="Annual Revenue"
              validateAsNumber={true}
              validateAsString={false}
              max={15}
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
          </Skeleton>
        </div>
      </div>
    </>
  );
};

export default LeadForm;
