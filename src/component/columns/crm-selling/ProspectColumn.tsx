// src/component/columns/ProspectColumn.tsx
import { Button, Flex, Tag } from 'antd/es';
import type { ColumnsType } from 'antd/es/table';
import { commonOptions, leadStatusOptions } from '@/utils/constant'; // Assuming you have this for status/filter options
import { COMMON_TEXTS } from '@/utils/enums';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon } from '@/utils/icons/icons';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import InputBox from '../../commons/commonInput/Input';
import SelectBox from '../../commons/selectbox/selectbox';

interface ProspectDataType {
    key: string;
    id: string;
    companyName: string;
    industry: string;
    territory: string;
    filter: string;
    createdOn: string;
    status: string;
    owner: string;
}

export const ProspectColumns = (): ColumnsType<ProspectDataType> => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { fieldPermissions, currentModule } = useSelector((state: any) => state.reduxData);
    const handleClick = (id: any, eventType: string) => {
        if (eventType === COMMON_TEXTS.DELETE) {
            dispatch(
                reduxSliceData({ key: 'deleteModalId', data: id })
            );
            dispatch(addOpenModal('deleteModal'));
        } else {
            router.push(`/${currentModule}/${eventType}/${id}`)
            dispatch(reduxSliceData({ key: 'eventType', data: eventType }))
            dispatch(reduxSliceData({ key: 'eventId', data: id }))
        }
    }
    return [

        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            // sorter: (a, b) => a.id.localeCompare(b.id),
            width: 100,
            sorter: {
                compare: commonSorter('id'),
                multiple: 1
            },
        },
        {
            title: 'Company Name',
            dataIndex: 'companyName',
            key: 'companyName',
            // width: 200,
            ellipsis: true,
            sorter: {
                compare: commonSorter('companyName'),
                multiple: 1
            },
        },
        {
            title: 'Industry',
            dataIndex: 'industry',
            key: 'industry',
            sorter: {
                compare: commonSorter('industry'),
                multiple: 1
            },
            width: 150,
            filters: Array.from(new Set(commonOptions.map(opt => opt.label))).map(label => ({ text: label, value: label })),
            onFilter: (value, record) => record.industry.indexOf(value as string) === 0,
        },
        {
            title: 'Territory',
            dataIndex: 'territory',
            key: 'territory',
            sorter: {
                compare: commonSorter('territory'),
                multiple: 1
            },
            width: 150,
        },
        {
            title: 'Filter',
            dataIndex: 'filter',
            key: 'filter',
            sorter: {
                compare: commonSorter('filter'),
                multiple: 1
            },
            width: 120,
            render: (filter: string) => (
                <Tag color={filter === 'Active' ? 'green' : filter === 'New' ? 'blue' : 'geekblue'}>
                    {filter.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Created On',
            dataIndex: 'createdOn',
            key: 'createdOn',
            width: 150,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            sorter: {
                compare: commonSorter('status'),
                multiple: 1
            },
            width: 120,
            render: (status: string) => (
                <Tag color={status === 'Active' ? 'green' : 'volcano'}>
                    {status.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Owner',
            dataIndex: 'owner',
            key: 'owner',
            sorter: {
                compare: commonSorter('owner'),
                multiple: 1
            },
            width: 150,
        },
        {
            title: 'Action',
            dataIndex: 'action',
            width: 150,
            fixed: 'right',
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        {/* <Button title="View" className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.VIEW)}>
                                {vieweyeIcon}
                            </Button> */}
                        {canUpdate && <Button
                            title='Edit'
                            onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}> {dltIcon} </Button>
                        }
                    </Flex>
                )
            },
        },
    ];
}

// src/component/columns/ProspectLeadColumns.tsx

interface ProspectLeadDataType {
    key: string;
    no: number;
    leadName: string;
    email: string;
    mobileNo: string;
    leadOwner: string;
    status: string;
}


// Dummy options for demonstration if leadStatusOptions is not available
const dummyLeadStatusOptions = [
    { label: 'New Lead', value: 'new' },
    { label: 'Contacted', value: 'contacted' },
    { label: 'Qualified', value: 'qualified' },
    { label: 'Unqualified', value: 'unqualified' },
    { label: 'Converted', value: 'converted' },
];

export const ProspectLeadColumns = (): any => [
    {
        title: 'No.',
        dataIndex: 'no',
        key: 'no',
        width: 80,
        sorter: {
            compare: commonSorter('no'),
            multiple: 1
        },

        editable: true, // Made editable
        inputComponent: InputBox,
        inputProps: {
            inputPlaceholder: 'Enter No.',
            validateAsNumber: true, // Assuming 'No.' is a number
            AllowFloatValue: false,
            required: true,
            max: 5, // Assuming a small number
        },
    },
    {
        title: 'Lead Name',
        dataIndex: 'leadName',
        sorter: {
            compare: commonSorter('leadName'),
            multiple: 1
        },

        key: 'leadName',
        width: 180,
        editable: true,
        inputComponent: InputBox,
        inputProps: {
            inputPlaceholder: 'Enter Lead Name',
            validateAsString: true,
            required: true,
            max: 180,
        },
    },
    {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
        width: 200,
        sorter: {
            compare: commonSorter('email'),
            multiple: 1
        },

        ellipsis: true,
        editable: true, // Made editable
        inputComponent: InputBox,
        inputProps: {
            isEmail: true,
            inputPlaceholder: 'Enter Email',
            validateAsString: true,
            // You might want to add a regex rule for email validation here
            rules: [{ type: 'email', message: 'Please enter a valid email!' }],
            required: true,
            max: 255,
        },
    },
    {
        title: 'Mobile No.',
        dataIndex: 'mobileNo',
        key: 'mobileNo',
        width: 150,
        editable: true, // Made editable
        inputComponent: InputBox,
        inputProps: {
            inputPlaceholder: 'Enter Mobile No.',
            validateAsString: false, // Treat as string to allow various formats (+, -, spaces)
            // You might want to add a regex rule for phone number validation here
            required: true,
            max: 16,
            validateAsNumber: true,
            min: 8
        },
    },
    {
        title: 'Lead Owner',
        dataIndex: 'leadOwner',
        key: 'leadOwner',
        sorter: {
            compare: commonSorter('leadOwner'),
            multiple: 1
        },

        width: 150,
        editable: true, // Made editable
        inputComponent: InputBox, // Or a SelectBox if lead owner is a predefined list
        inputProps: {
            inputPlaceholder: 'Enter Lead Owner',
            validateAsString: true,
            required: true,
            max: 100,
        },
    },

    {
        title: 'Status', // This seems redundant if 'Opportunity Status' exists.
        dataIndex: 'status',
        key: 'status',
        width: 120,
        editable: true, // Made editable
        inputComponent: SelectBox,
        inputProps: {
            selectOptions: leadStatusOptions || dummyLeadStatusOptions, // Use provided or dummy options
            selectPlaceholder: 'Select Status',
            keyField: 'value',
            valueField: 'label',
            required: true,
            rules: [
                {
                    required: true,
                    message: `Please select a status`,
                },
            ]
        },
    },
];

// src/component/columns/ProspectOpportunityColumns.tsx

interface ProspectOpportunityDataType {
    key: string;
    no: number;
    opportunity: string;
    amount: string;
    stage: string;
    dealOwner: string;
    probability: string;
    closing: string;
}

export const ProspectOpportunityColumns = (): ColumnsType<ProspectOpportunityDataType> => [
    {
        title: 'No.',
        dataIndex: 'no',
        key: 'no',
        width: 80,
        sorter: {
            compare: commonSorter('no'),
            multiple: 1
        },
    },
    {
        title: 'Opportunity',
        dataIndex: 'opportunity',
        key: 'opportunity',
        width: 200,
        ellipsis: true,
        sorter: {
            compare: commonSorter('opportunity'),
            multiple: 1
        },
    },
    {
        title: 'Amount',
        dataIndex: 'amount',
        key: 'amount',
        width: 120,
    },
    {
        title: 'Stage',
        dataIndex: 'stage',
        key: 'stage',
        sorter: {
            compare: commonSorter('stage'),
            multiple: 1
        },
        width: 150,
    },
    {
        title: 'Deal Owner',
        dataIndex: 'dealOwner',
        key: 'dealOwner',
        width: 150,
        sorter: {
            compare: commonSorter('dealOwner'),
            multiple: 1
        },
    },
    {
        title: 'Probability',
        dataIndex: 'probability',
        key: 'probability',
        width: 100,
        sorter: {
            compare: commonSorter('probability'),
            multiple: 1
        },
    },
    {
        title: 'Closing',
        dataIndex: 'closing',
        key: 'closing',
        width: 120,
    },
];