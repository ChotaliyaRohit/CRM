// src/component/columns/RawMaterialColumns.tsx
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

interface RawMaterialDataType {
    key: string;
    id: string;
    name: string;
    description: string;
    lastUpdated: string;
}

export const RawMaterialColumns = (): ColumnsType<RawMaterialDataType> => {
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

    const columns: ColumnsType<RawMaterialDataType> = [

        {
            title: 'Material Type',
            dataIndex: 'materialType',
            key: 'materialType', sorter: {
                compare: commonSorter('materialType'),
                multiple: 1
            },
        },


        // {
        //     title: 'Last Updated',
        //     dataIndex: 'lastUpdated',
        //     key: 'lastUpdated',
        // },
        {
            title: 'Status',
            dataIndex: 'isActive',
            key: 'isActive',
            render: (_: any, record: any) => (
                <SwitchComponent
                    masterName="Raw Materials"
                    formName="rawMaterials"
                    idName="materialId"
                    idValue={record.materialId}
                    status={record.isActive}
                    url={service?.API_URL?.rawMaterials?.listing} // adjust if endpoint differs
                    disabled={!rolePermiListArray(fieldPermissions, 'CS')}
                />
            ),
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            width: 300,
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        <Button title="View" className="btn-outline" onClick={() => handleClick(record.materialId, COMMON_TEXTS.VIEW)}>
                            {vieweyeIcon}
                        </Button>

                        {canUpdate && <Button
                            title='Edit'
                            onClick={() => handleClick(record.materialId, COMMON_TEXTS.EDIT)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(record.materialId, COMMON_TEXTS.DELETE)}> {dltIcon} </Button>
                        }
                        <Button
                            title='Like'
                            onClick={() => handleClick(record.materialId, COMMON_TEXTS.LIKE)}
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