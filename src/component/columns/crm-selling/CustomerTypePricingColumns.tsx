import InputBox from "@/component/commons/commonInput/Input";


export const CustomerTypePricingColumns = () => {
    return [
        {
            title: 'No.',
            dataIndex: 'serialNo',
            key: 'serialNo',
            editable: false,
        },
        {
            title: 'Select Customer Type',
            dataIndex: 'customerType',
            key: 'customerType',
            editable: true,
            inputProps: {
                placeholder: 'Select Type',
                options: [
                    { label: 'Retail', value: 'retail' },
                    { label: 'Wholesale', value: 'wholesale' },
                    { label: 'Online', value: 'online' },
                ],
                required: true,
            },
        },
        {
            title: 'Applicable Discount',
            dataIndex: 'discount',
            key: 'discount',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Discount (%)',
                validateAsNumber: true,
                AllowFloatValue: true,
                suffix: '%',
                max: 5,
                required: true,
            },
        },
        {
            title: 'Effective From',
            dataIndex: 'effectiveFrom',
            key: 'effectiveFrom',
            editable: true,

        },
        {
            title: 'Effective To',
            dataIndex: 'effectiveTo',
            key: 'effectiveTo',
            editable: true,

        },
        {
            title: 'Apply to all Products',
            dataIndex: 'applyAll',
            key: 'applyAll',
            editable: true,
            inputProps: {},
        },
    ];
};
