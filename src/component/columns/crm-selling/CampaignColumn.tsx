// src/component/columns/CampaignColumns.tsx
import React from 'react';
import { ColumnsType, } from 'antd/es/table';
import { COMMON_TEXTS } from '@/utils/enums';
import { useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { HeartOutlined } from '@ant-design/icons';
import { Flex, Button, } from 'antd/es';

interface CampaignDataType {
    key: string;
    id: string;
    campaignName: string;
    lastUpdated: string;
}

export const CampaignColumns = ({ handleClick }: { handleClick: (id: any, eventType: string) => void }): ColumnsType<CampaignDataType> => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);

    const columns: ColumnsType<CampaignDataType> = [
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
            title: 'Campaign Name',
            dataIndex: 'campaignName',
            key: 'campaignName',
            width: 250,
            sorter: {
                compare: commonSorter('campaignName'),
                multiple: 1
            },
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
                        <Button title="View" className="btn-outline" onClick={() => handleClick(COMMON_TEXTS.VIEW, record)}>
                            {vieweyeIcon}
                        </Button>

                        {canUpdate && <Button
                            title='Edit'
                            onClick={() => handleClick(COMMON_TEXTS.EDIT, record)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(COMMON_TEXTS.DELETE, record)}> {dltIcon} </Button>
                        }
                        <Button
                            title='Like'
                            onClick={() => handleClick(COMMON_TEXTS.LIKE, record)}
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