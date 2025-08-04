// src/component/columns/RfqColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, message, Tag } from 'antd/es';
import { HeartOutlined, UploadOutlined } from '@ant-design/icons';

interface RfqDataType {
    key: string;
    srNo: number;
    rfqId: string;
    opportunityId: string;
    itemCode: string;
    deliveryScheduled: string;
    quotationValidityDays: number;
    status: string;
    quoteSubmissionDate: string;
    requestedQuantity: number;
    trialLotCost: number;
    paymentTerms: string;
    totalCost: number;
    documents: string[]; // Array of file names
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
        } else if (eventType == COMMON_TEXTS.LIKE) {
            message.info(`${id} liked successfully!`);

        } else {
            router.push(`/${currentModule}/${eventType}/${id}`);
            dispatch(reduxSliceData({ key: 'eventType', data: eventType }));
            dispatch(reduxSliceData({ key: 'eventId', data: id }));
        }
    };

    const handleDocumentsClick = (documents: string[], rfqId: string) => {
        // This would typically open a modal or new page to display/manage documents
        message.info(`Showing documents for RFQ ID: ${rfqId}. Files: ${documents.join(', ')}`);
        dispatch(reduxSliceData({ key: 'documentViewerData', data: { rfqId, documents } }));
        dispatch(addOpenModal('documentViewerModal')); // Assuming you have a modal for document viewing
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Accepted': return 'success';
            case 'Hold': return 'warning';
            case 'Rejected': return 'error';
            case 'In Review': return 'processing';
            default: return 'default';
        }
    };

    const columns: ColumnsType<RfqDataType> = [
        {
            title: 'Sr. No.',
            dataIndex: 'srNo',
            key: 'srNo',
            width: 80,
            fixed: 'left',
            sorter: (a, b) => a.srNo - b.srNo,
        },
        {
            title: 'RFQ ID',
            dataIndex: 'rfqId',
            key: 'rfqId',
            width: 120,
            fixed: 'left',
            sorter: (a, b) => a.rfqId.localeCompare(b.rfqId),
        },
        {
            title: 'Opportunity ID',
            dataIndex: 'opportunityId',
            key: 'opportunityId',
            width: 150,
            sorter: (a, b) => a.opportunityId.localeCompare(b.opportunityId),
            ellipsis: true,
        },
        {
            title: 'Item Code',
            dataIndex: 'itemCode',
            key: 'itemCode',
            width: 150,
            sorter: (a, b) => a.itemCode.localeCompare(b.itemCode),
            ellipsis: true,
        },
        {
            title: 'Delivery Scheduled',
            dataIndex: 'deliveryScheduled',
            key: 'deliveryScheduled',
            width: 150,
            sorter: (a, b) => new Date(a.deliveryScheduled).getTime() - new Date(b.deliveryScheduled).getTime(),
        },
        {
            title: 'Quotation Validity (Days)',
            dataIndex: 'quotationValidityDays',
            key: 'quotationValidityDays',
            width: 180,
            sorter: (a, b) => a.quotationValidityDays - b.quotationValidityDays,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            render: (status: string) => <Tag color={getStatusColor(status)}>{status}</Tag>,
            sorter: (a, b) => a.status.localeCompare(b.status),
        },
        {
            title: 'Quote submission date',
            dataIndex: 'quoteSubmissionDate',
            key: 'quoteSubmissionDate',
            width: 180,
            sorter: (a, b) => new Date(a.quoteSubmissionDate).getTime() - new Date(b.quoteSubmissionDate).getTime(),
        },
        {
            title: 'Requested Quantity',
            dataIndex: 'requestedQuantity',
            key: 'requestedQuantity',
            width: 150,
            sorter: (a, b) => a.requestedQuantity - b.requestedQuantity,
        },
        {
            title: 'Trial lot cost (INR)',
            dataIndex: 'trialLotCost',
            key: 'trialLotCost',
            width: 180,
            sorter: (a, b) => a.trialLotCost - b.trialLotCost,
        },
        {
            title: 'Payment terms',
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
            sorter: (a, b) => a.totalCost - b.totalCost,
        },
        {
            title: 'Documents',
            dataIndex: 'documents',
            key: 'documents',
            width: 120,
            render: (documents: string[], record: RfqDataType) => (
                documents && documents.length > 0 ? (
                    <Button
                        type="link"
                        icon={<UploadOutlined />}
                        onClick={() => handleDocumentsClick(documents, record.rfqId)}
                    >
                        View ({documents.length})
                    </Button>
                ) : (
                    <span>No Files</span>
                )
            ),
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            width: 180,
            fixed: 'right',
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