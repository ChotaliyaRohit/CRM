import InputBox from "../../commons/commonInput/Input";

export const CustomerSpecificationColumns = () => {
    return [

        {
            title: 'Item Code',
            dataIndex: 'itemCode',
            key: 'itemCode',
            editable: false,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Item Code',
                validateAsString: true,
                required: true,
                max: 20, // Adjusted max length based on typical item codes, image shows 'MAT-MR-2025-0001'
            },
        },
        {
            title: 'Qty',
            dataIndex: 'qty',
            key: 'qty',
            editable: false,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Quantity',
                validateAsNumber: true,
                AllowFloatValue: false, // Assuming quantity is an integer
                required: true,
                max: 10, // Max digits for quantity
            },
        },
        {
            title: 'Rate (INR)',
            dataIndex: 'rateINR',
            key: 'rateINR',
            editable: false,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Rs. 0.00',
                validateAsNumber: true,
                AllowFloatValue: true, // Rate can be a decimal
                required: true,
                max: 18, // Max digits for currency value
            },
        },
        {
            title: 'Amount (INR)',
            dataIndex: 'amountINR',
            key: 'amountINR',
            editable: false, // Assuming calculated, not directly editable
            inputComponent: InputBox, // Still provide if editable, but likely for display
            inputProps: {
                inputPlaceholder: 'Rs. 0.00',
                validateAsNumber: true,
                AllowFloatValue: true,
                max: 18,
            },
        },

    ];
};