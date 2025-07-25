import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { marketSegmentOptions, commonOptions, industryOptions } from "@/utils/constant";
import { Skeleton } from "antd/es";

const ProspectOverviewForm: React.FC<any> = () => {
    return (
        <>
            <h2 className='form-title'>Prospect Details</h2>
            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        required
                        label="Company Name"
                        name="companyName"
                        inputPlaceholder="Enter company name"
                        // rules={[{ required: true, message: 'Company Name is required!' }]}
                        max={100}
                    />
                    <SelectBox
                        label="Market Segment"
                        name="marketSegment"
                        keyField="value"
                        valueField="label"
                        selectOptions={marketSegmentOptions}
                        selectPlaceholder="Select market segment"
                    />
                    <SelectBox
                        label="Prospect Owner"
                        name="owner"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Assuming commonOptions has users/owners
                        selectPlaceholder="Select prospect owner"
                    />
                    <InputBox
                        label="Customer Group"
                        name="customerGroup"
                        inputPlaceholder="Enter customer group"
                        max={100}
                    />
                    <SelectBox
                        label="Industry"
                        name="industry"
                        keyField="value"
                        valueField="label"
                        selectOptions={industryOptions}
                        selectPlaceholder="Select industry"
                    />
                    <InputBox
                        label="Website"
                        name="website"
                        inputPlaceholder="Enter website URL"
                        rules={[{ type: 'url', message: 'Please enter a valid URL!' }]}
                        max={200}
                    />
                    <InputBox
                        label="No. of Employees"
                        name="noOfEmployees"
                        inputPlaceholder="Enter number of employees"
                        // type="number"
                        min={0}
                    />
                    <InputBox
                        label="Territory"
                        name="territory"
                        inputPlaceholder="Enter territory"
                        max={100}
                    />
                    <InputBox
                        label="Fax"
                        name="fax"
                        inputPlaceholder="Enter fax number"
                        max={50}
                    />
                    <InputBox
                        label="Annual Revenue"
                        name="annualRevenue"
                        inputPlaceholder="Enter annual revenue"
                        // type="number"
                        min={0}
                    />
                    <SelectBox
                        label="Company"
                        name="company"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Assuming commonOptions has company names
                        selectPlaceholder="Select company"
                    />
                </Skeleton>
            </div>
        </>
    );
};

export default ProspectOverviewForm;