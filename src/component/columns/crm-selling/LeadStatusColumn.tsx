// src/component/columns/LeadStatusColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, message } from 'antd/es';
import { HeartOutlined } from '@ant-design/icons';
import service from '@/component/commons/service/service';
import SwitchComponent from '@/component/commons/switchComponent/SwitchComponent';

interface LeadStatusDataType {
    key: string;
    leadStatusId: number;
    name: string;
    description: string;
    displayOrder: number;
    isActive: boolean;
    modifiedDate: string | null;
}

export const LeadStatusColumns = (): ColumnsType<LeadStatusDataType> => {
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

    const columns: ColumnsType<LeadStatusDataType> = [
        // {
        //     title: 'ID',
        //     dataIndex: 'leadStatusId',
        //     key: 'leadStatusId',
        //     fixed: 'left',
        //     sorter: {
        //         compare: commonSorter('leadStatusId'),
        //         multiple: 1
        //     },
        // },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: {
                compare: commonSorter('name'),
                multiple: 1
            },
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            sorter: {
                compare: commonSorter('description'),
                multiple: 1
            },
            ellipsis: true,
        }, { title: 'Display Order', dataIndex: 'displayOrder', key: 'displayOrder' },
        {
            title: 'Display Order',
            dataIndex: 'displayOrder',
            key: 'displayOrder',
            sorter: {
                compare: commonSorter('displayOrder'),
                multiple: 1
            },
        }, {
            title: 'Created By',
            dataIndex: 'createdBy',
            key: 'createdBy',
            sorter: {
                compare: commonSorter('createdBy'),
                multiple: 1
            },
        },
        {
            title: 'Last Updated',
            dataIndex: 'modifiedDate',
            key: 'modifiedDate',
            sorter: {
                compare: commonSorter('modifiedDate'),
                multiple: 1
            },
        },
        {
            title: 'Status',
            dataIndex: 'isActive',
            key: 'isActive',
            render: (_: any, record: any) => (
                <SwitchComponent
                    masterName="Lead Status"
                    formName="leadstatus"
                    idName="leadStatusId"
                    idValue={record.leadStatusId}
                    status={record.isActive}
                    url={service?.API_URL?.leadStatus?.listing} // adjust if endpoint differs
                    disabled={!rolePermiListArray(fieldPermissions, 'CS')}
                />
            ),
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        <Button title="View" className="btn-outline" onClick={() => handleClick(record.leadStatusId || record.id, COMMON_TEXTS.VIEW)}>
                            {vieweyeIcon}
                        </Button>
                        {canUpdate && (
                            <Button title="Edit" className="btn-outline" onClick={() => handleClick(record.leadStatusId || record.id, COMMON_TEXTS.EDIT)}>
                                {editIcon}
                            </Button>
                        )}
                        {canDelete && (
                            <Button title="Delete" className="btn-outline" onClick={() => handleClick(record.leadStatusId || record.id, COMMON_TEXTS.DELETE)}>
                                {dltIcon}
                            </Button>
                        )}
                        <Button title="Like" className="btn-outline" onClick={() => handleClick(record.leadStatusId, COMMON_TEXTS.LIKE)}>
                            <HeartOutlined />
                        </Button>
                    </Flex>
                );
            },
        },
    ];

    return columns;
};