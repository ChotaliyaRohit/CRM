import React from "react";
import {
  requirementTypeOptions,
  assignToOptions,
  countryOptions,
} from "@/utils/constant";
import { Skeleton } from "antd/es";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { LocationIcon, UserIcon } from "@/utils/icons/icons";
import { useSelector } from "react-redux";

const LeadForm: React.FC<any> = ({
  form,
  disabled,
  setRequirementType,
  requirementType,
}: any) => {
  const leadDetails = useSelector((state: any) => state.reduxData?.leadDetails);

  const {
    leadTypeData,
    leadSourceData,
    industryData,
    marketSegmentData,
    leadStatusData,
    leadSourceAttributesData,
  } = useSelector((state: any) => state.reduxData);

  return (
    <>
      <div className="basicInfo bg-white">
        <h2 className="flex items-center gap-2 mb-6">
          <span className="text-white">{UserIcon}</span>
          Series
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <Skeleton active={true} loading={false}>
            {/* Series */}
            <InputBox
              required
              label="Series"
              name="series"
              inputPlaceholder="CRM-LEAD-YYYY"
              disabled={disabled}
            />

            {/* Lead Type */}
            <SelectBox
              disabled={disabled}
              label="Lead Type"
              name="leadTypeId"
              keyField="leadTypeId"
              valueField="name"
              selectOptions={leadTypeData?.map((t: any) => ({
                leadTypeId: t.leadTypeId,
                name: t.name,
              }))}
              selectPlaceholder="Select Lead Type"
            />

            {/* Source Attribute */}
            <SelectBox
              disabled={disabled}
              label="Source Attribute"
              name="leadSourceAttributeId"
              keyField="id"
              valueField="name"
              selectOptions={leadSourceAttributesData?.map((t: any) => ({
                id: t.leadSourceAttributeId,
                name: t.name,
              }))}
              selectPlaceholder="Select Attribute Source"
            />

            {/* Lead Owner */}
            <SelectBox
              label="Lead Owner"
              name="leadOwnerId"
              keyField="value"
              valueField="label"
              selectOptions={assignToOptions}
              selectPlaceholder="Select Creator"
              disabled={disabled}
            />

            {/* Lead Source */}
            <SelectBox
              disabled={disabled}
              label="Source"
              name="leadSourceId"
              keyField="id"
              valueField="name"
              selectOptions={leadSourceData?.map((t: any) => ({
                id: t.leadSourceId,
                name: t.name,
              }))}
              selectPlaceholder="Select Source"
            />

            {/* Lead Status */}
            <SelectBox
              disabled={disabled}
              label="Status"
              name="leadStatusId"
              keyField="id"
              valueField="name"
              selectOptions={leadStatusData?.map((t: any) => ({
                id: t.leadStatusId,
                name: t.name,
              }))}
              selectPlaceholder="Select Status"
            />

            {/* Description */}
            <InputBox
              label="Description"
              name="description"
              inputPlaceholder="Enter Description"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={disabled}
              required
            />

            {/* Requirement Type */}
            <SelectBox
              disabled={disabled}
              label="Requirement Type"
              name="requirementTypes"
              keyField="value"
              valueField="label"
              selectOptions={requirementTypeOptions}
              selectPlaceholder="Select Requirement Type"
              mode="multiple"
              handleMultiSelectChange={(value: any) => {
                setRequirementType(value);
                form.setFieldsValue({ requirementTypes: value });
              }}
            />

            {/* Assign To */}
            <SelectBox
              disabled={disabled}
              label="Assign To"
              name="assignTo"
              keyField="value"
              valueField="label"
              selectOptions={assignToOptions}
              selectPlaceholder="Select Assign To"
            />

            {/* Lead Temperature */}
            <InputBox
              disabled={disabled}
              label="Lead Temperature"
              name="leadTemperature"
              inputPlaceholder="Lead Temperature"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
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
              required
              disabled={disabled}
              label="Customer Name"
              name="name"
              inputPlaceholder="Customer Name"
              validateAsNumber={false}
              validateAsString={false}
              max={100}
            />

            {/* Industry */}
            <SelectBox
              required
              disabled={disabled}
              label="Industry"
              name="industryId"
              keyField="id"
              valueField="name"
              selectOptions={industryData?.map((t: any) => ({
                id: t.industryId,
                name: t.name,
              }))}
              selectPlaceholder="Select Industry"
            />

            {/* City */}
            <InputBox
              disabled={disabled}
              label="City"
              name="city"
              inputPlaceholder="City"
              validateAsNumber={false}
              validateAsString={true}
              max={50}
            />

            {/* Employees */}
            <InputBox
              disabled={disabled}
              label="No. Of Employees"
              name="noOfEmployees"
              inputPlaceholder="Number of Employees"
              required
            />

            {/* Market Segment */}
            <SelectBox
              disabled={disabled}
              label="Market Segment"
              name="marketSegmentId"
              keyField="id"
              valueField="name"
              selectOptions={marketSegmentData?.map((t: any) => ({
                id: t.marketSegmentId,
                name: t.name,
              }))}
              selectPlaceholder="Select Market Segment"
            />

            {/* State */}
            <InputBox
              disabled={disabled}
              label="State"
              name="stateId"
              inputPlaceholder="State"
              validateAsNumber={false}
              validateAsString={true}
              max={50}
            />

            {/* Revenue */}
            <InputBox
              disabled={disabled}
              label="Annual Revenue"
              name="annualRevenue"
              inputPlaceholder="Annual Revenue"
              validateAsNumber={true}
              validateAsString={false}
              max={15}
            />

            {/* Country */}
            <SelectBox
              disabled={disabled}
              label="Country"
              name="countryId"
              keyField="value"
              valueField="label"
              selectOptions={countryOptions}
              selectPlaceholder="Select Country"
            />
          </Skeleton>
        </div>
      </div>
    </>
  );
};

export default LeadForm;
