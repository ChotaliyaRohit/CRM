import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const ContractFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-5 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="contractIdFilter" inputPlaceholder="Contract ID" />
                <SelectBox
                    name="contractStatusFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Active', 'Expired', 'Draft', 'Signed'].includes(opt.label))}
                    selectPlaceholder="Select Status"
                />
                <InputBox name="partyNameFilter" inputPlaceholder="Party Name" />
                <SelectBox
                    name="fulfillmentStatusFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Fulfilled', 'Partially Fulfilled', 'Pending'].includes(opt.label))}
                    selectPlaceholder="Select Fulfillment Status"
                />
                {/* <Datepicker name="contractStartFromFilter" placeholder="Select Date" /> */}
                {/* <Datepicker name="contractStartToFilter" placeholder="Select Date" /> */}
                <InputBox name="documentNameFilter" inputPlaceholder="Document Name" />
            </Skeleton>
        </div>
    );
};

export default ContractFilterForm;