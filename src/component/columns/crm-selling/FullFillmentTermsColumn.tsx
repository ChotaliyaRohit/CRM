// src/component/columns/FulfillmentTermsColumn.tsx
import React from 'react';
import { Checkbox, Input } from 'antd/es'; // We'll keep these imports for now, but their direct use in render will change
import type { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input'; // Import InputBox

interface FulfillmentTermDataType {
    key: string;
    no: number;
    fulfilled: boolean;
    requirement: string;
    notes: string;
}

export const FulfillmentTermsColumn = (editable: boolean = false): ColumnsType<FulfillmentTermDataType> => {
    const columns = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 80,
        },
        {
            title: 'Fulfilled',
            dataIndex: 'fulfilled',
            key: 'fulfilled',
            width: 100,
            editable: editable, // Make it editable based on the prop
            inputComponent: Checkbox, // Use Antd Checkbox directly as inputComponent
            inputProps: {}, // Checkbox typically doesn't need specific inputProps for validation
            render: (fulfilled: boolean) => (
                <Checkbox checked={fulfilled} disabled={!editable} /> // Still render the checkbox for display
            ),
        },
        {
            title: 'Requirement',
            dataIndex: 'requirement',
            key: 'requirement',
            width: 250,
            editable: editable, // Make it editable based on the prop
            inputComponent: InputBox, // Use your custom InputBox
            inputProps: {
                inputPlaceholder: 'Enter requirement',
                validateAsString: true,
                required: true,
                max: 250, // Example max length
            },
        },
        {
            title: 'Notes',
            dataIndex: 'notes',
            key: 'notes',
            width: 300,
            ellipsis: true,
            editable: editable, // Make it editable based on the prop
            inputComponent: InputBox, // Use your custom InputBox
            inputProps: {
                isTextArea: true, // Use textarea for notes
                inputPlaceholder: 'Enter notes',
                autoSize: { minRows: 1, maxRows: 3 },
                validateAsString: true,
                max: 500, // Example max length
            },
        },
    ];


    return columns;
};