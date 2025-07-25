// src/component/columns/ContractTemplateColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, message, Checkbox } from 'antd/es';
import { HeartOutlined, MinusCircleOutlined } from '@ant-design/icons';
import InputBox from '../../commons/commonInput/Input';

interface ContractTemplateDataType {
    key: string;
    id: string;
    title: string;
    lastUpdated: string;
}

interface TemplateFulfillmentTermDataType {
    key: string;
    no: number;
    fulfilled: boolean;
    notes: string; // The image shows "Notes" directly
}
export const ContractTemplateColumns = (): ColumnsType<ContractTemplateDataType> => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { fieldPermissions, currentModule } = useSelector((state: any) => state.reduxData);

    const handleClick = (id: any, eventType: string) => {
        if (eventType === COMMON_TEXTS.DELETE) {
            dispatch(
                reduxSliceData({ key: 'deleteModalId', data: id })
            );
            dispatch(addOpenModal('deleteModal'));
        } else if (eventType == COMMON_TEXTS.LIKE) {
            message.info(`${id} liked successfully!`);

        } else {
            router.push(`/${currentModule}/${eventType}/${id}`);
            dispatch(reduxSliceData({ key: 'eventType', data: eventType }));
            dispatch(reduxSliceData({ key: 'eventId', data: id }));
        }
    };

    const columns: any = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: 100,
            fixed: 'left',
            sorter: {
                compare: commonSorter('id'),
                multiple: 1
            },
        },
        {
            title: 'Title',
            dataIndex: 'title',
            key: 'title',
            width: 300,
            sorter: {
                compare: commonSorter('title'),
                multiple: 1
            }, ellipsis: true,
        },
        {
            title: 'Last Updated',
            dataIndex: 'lastUpdated',
            key: 'lastUpdated',
            width: 150,
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            width: 180,
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        <Button title="View" className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.VIEW)}>
                            {vieweyeIcon}
                        </Button>

                        {canUpdate && <Button
                            title='Edit'
                            onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}> {dltIcon} </Button>
                        }
                        <Button
                            title='Like'
                            onClick={() => handleClick(record.key, COMMON_TEXTS.LIKE)}
                            className="btn-outline"
                        >
                            <HeartOutlined />
                        </Button>
                    </Flex>
                );
            },
        },
    ];

    return columns;
};

export const TemplateFulfillmentTermsColumns = (): ColumnsType<TemplateFulfillmentTermDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Fulfilled', // Checkbox as per image
            dataIndex: 'fulfilled',
            key: 'fulfilled',
            width: 100,
            editable: true,
            inputComponent: Checkbox,
            inputProps: {
                valuePropName: 'checked',
            },
            render: (checked: boolean) => <Checkbox checked={checked} disabled />,
        },
        {
            title: 'Notes', // This is the field to edit
            dataIndex: 'notes',
            key: 'notes',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter notes for fulfillment",
                rules: [{ required: true, message: 'Notes are required' }],
            },
        },

    ];

    return columns;
};