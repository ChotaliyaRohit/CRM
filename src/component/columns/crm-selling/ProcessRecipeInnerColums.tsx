// src/component/columns/RfqColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon } from '@/utils/icons/icons';
import { Flex, Button, Tag, Checkbox } from 'antd/es';

interface RfqDataType {
    key: string;
    srNo: number;
    rfqId: string;
    opportunityId: string;
    itemCode: string;
    deliverySchedule: string; // Corrected from deliveryScheduled
    requestedQuantity: number;
    quotationValidityDays: number;
    quoteSubmissionDate: string;
    paymentTerms: string;
    totalCost: number;
    status: string;
    documents: string[];
}

export const RfqColumns = (): ColumnsType<RfqDataType> => {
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
            router.push(`/${currentModule}/${eventType}/${id}`);
            dispatch(reduxSliceData({ key: 'eventType', data: eventType }));
            dispatch(reduxSliceData({ key: 'eventId', data: id }));
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Accept': return 'success';
            case 'Hold': return 'warning';
            case 'Rejected': return 'error';
            case 'In Review': return 'processing';
            default: return 'default';
        }
    };

    const columns: ColumnsType<RfqDataType> = [

        {
            title: 'RFQ ID',
            dataIndex: 'rfqId',
            key: 'rfqId',
            width: 120,
        },
        {
            title: 'Opportunity ID',
            dataIndex: 'opportunityId',
            key: 'opportunityId',
            width: 150,
            ellipsis: true,
        },
        {
            title: 'Item Code',
            dataIndex: 'itemCode',
            key: 'itemCode',
            width: 150,
            ellipsis: true,
        },
        {
            title: 'Delivery Schedule',
            dataIndex: 'deliveryScheduled',
            key: 'deliveryScheduled',
            width: 150,
        },
        {
            title: 'Requested Quantity',
            dataIndex: 'requestedQuantity',
            key: 'requestedQuantity',
            width: 150,
        },
        {
            title: 'Quotation Validity (Days)',
            dataIndex: 'quotationValidityDays',
            key: 'quotationValidityDays',
            width: 180,
        },
        {
            title: 'Quote Submission Date',
            dataIndex: 'quoteSubmissionDate',
            key: 'quoteSubmissionDate',
            width: 180,
        },
        {
            title: 'Payment Terms',
            dataIndex: 'paymentTerms',
            key: 'paymentTerms',
            width: 200,
            ellipsis: true,
        },
        {
            title: 'Total Cost (INR)',
            dataIndex: 'totalCost',
            key: 'totalCost',
            width: 150,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            render: (status: string) => <Tag color={getStatusColor(status)}>{status}</Tag>,
        },
        {
            title: 'Actions',
            dataIndex: 'actions',
            key: 'actions',
            width: 150,
            fixed: 'right',
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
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
                );
            },
        },
    ];

    return columns;
};
