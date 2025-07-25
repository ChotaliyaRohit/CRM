
// Dummy options for demonstration

import Datepicker from "@/component/commons/commondatepicker/datepicker";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { dltIcon } from "@/utils/icons/icons";
import { Button, Form } from "antd/es";

const opportunityOptions = [
    { value: 'opp_type_a', label: 'Opportunity Type A' },
    { value: 'opp_type_b', label: 'Opportunity Type B' },
    { value: 'opp_type_c', label: 'Opportunity Type C' },
];


const currencyOptions = [
    { value: 'usd', label: 'USD' },
    { value: 'inr', label: 'INR' },
    { value: 'eur', label: 'EUR' },
];

const contactPersonOptions = [
    { value: 'contact1', label: 'Alice Brown' },
    { value: 'contact2', label: 'Charlie Davis' },
    { value: 'contact3', label: 'Eve White' },
];


const ProspectOpportunityFields = () => { // Added form, initialValues, onFinish for form
    return (
        <div className="p-5 shadow-md">
            <div className="flex justify-end items-center filter-top-content">
                {/* <h2 className="text-lg font-bold">Editing Row #1</h2> */}
                <div className="flex gap-3">
                    <Button className='btn-outline'>{dltIcon}</Button>
                    <Button className='btn-outline'>Insert Below</Button>
                    <Button className='btn-outline'>Insert Above</Button>
                    <Button className='btn-outline'>Duplicate</Button>
                    <Button className='btn-outline'>Move</Button>
                </div>
            </div>

            <Form layout="vertical" className=''>
                {/* Original Top Row */}


                {/* New Fields added here */}
                <div className="grid grid-cols-2 gap-4 mt-6"> {/* New row for 2-column fields */}
                    <SelectBox
                        label="Opportunity"
                        name="opportunity"
                        keyField="value"
                        valueField="label"
                        selectOptions={opportunityOptions}
                        selectPlaceholder="Select Opportunity"
                        required
                    />
                    <InputBox
                        label="Probability (%)"
                        name="probability"
                        inputPlaceholder="e.g. 75.00"
                        validateAsNumber={true}
                        AllowFloatValue={true} // Allow decimal for percentage
                        max={6} // e.g., 100.00
                    />
                    <InputBox
                        label="Amount"
                        name="amount"
                        inputPlaceholder="e.g. 1000.00"
                        validateAsNumber={true}
                        AllowFloatValue={true} // Allow decimal for amount
                        required
                        max={20}
                    />
                    <InputBox
                        label="Stage"
                        name="stage"
                        inputPlaceholder="Enter Stage"
                        validateAsString={true}
                        required
                        max={100}
                    />
                    <InputBox
                        label="Deal Owner"
                        name="dealOwner"
                        inputPlaceholder="Enter Deal Owner"
                        validateAsString={true}
                        required
                        max={100}
                    />
                    <Datepicker
                        label="Closing Date"
                        name="closingDate"
                        required={true}
                        showTime={false} // Assuming just date
                        format="DD-MMM-YYYY"
                        placeholder="Select Closing Date"
                    />
                    <SelectBox
                        label="Currency"
                        name="currency"
                        keyField="value"
                        valueField="label"
                        selectOptions={currencyOptions}
                        selectPlaceholder="Select Currency"
                        required
                    />
                    <SelectBox
                        label="Contact Person"
                        name="contactPerson"
                        keyField="value"
                        valueField="label"
                        selectOptions={contactPersonOptions}
                        selectPlaceholder="Select Contact Person"
                        required
                    />
                </div>


            </Form>
        </div>
    );
};

export default ProspectOpportunityFields;