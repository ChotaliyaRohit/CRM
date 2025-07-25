// src/component/columns/ContractColumn.tsx
import { COMMON_TEXTS } from '@/utils/enums';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon } from '@/utils/icons/icons';
import { Button, Flex, Tag } from 'antd/es';
import type { ColumnsType } from 'antd/es/table';
import { useSelector } from 'react-redux';

interface ContractDataType {
    key: string;
    id: string;
    partyName: string;
    documentName: string;
    status: string;
    fulfillmentStatus: string;
    lastUpdated: string;
    assignedTo: string;
}
export const ContractColumns = ({ handleClick }: { handleClick: (id: any, eventType: string) => void }): ColumnsType<ContractDataType> => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);

    return [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            sorter: {
                compare: commonSorter('id'),
                multiple: 1
            }, width: 120,
        },
        {
            title: 'Party Name',
            dataIndex: 'partyName',
            key: 'partyName',
            width: 200,
            sorter: {
                compare: commonSorter('partyName'),
                multiple: 1
            }, ellipsis: true,
        },
        {
            title: 'Document Name',
            dataIndex: 'documentName',
            key: 'documentName',
            width: 250,
            ellipsis: true,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            render: (status: string) => {
                let color = 'blue';
                if (status === 'Active') {
                    color = 'green';
                } else if (status === 'Expired') {
                    color = 'red';
                } else if (status === 'Signed') {
                    color = 'purple';
                }
                return <Tag color={color}>{status.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Fulfillment Status',
            dataIndex: 'fulfillmentStatus',
            key: 'fulfillmentStatus',
            width: 180,
            render: (status: string) => {
                let color = 'default';
                if (status === 'Fulfilled') {
                    color = 'green';
                } else if (status === 'Partially Fulfilled') {
                    color = 'orange';
                } else if (status === 'Pending') {
                    color = 'volcano';
                }
                return <Tag color={color}>{status.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Last Updated On',
            dataIndex: 'lastUpdated',
            key: 'lastUpdated',
            width: 180,
            sorter: (a, b) => new Date(a.lastUpdated).getTime() - new Date(b.lastUpdated).getTime(),
        },
        {
            title: 'Assigned To',
            dataIndex: 'assignedTo',
            key: 'assignedTo',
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
    ]
}