import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { message } from 'antd/es';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';

interface ProcessParameter {
    key: string;
    parameterName: string;
    uom: string;
    ucl: number;
    lcl: number;
    deviationAllowed: boolean;
}

interface MachineProcessDataType {
    key: string;
    srNo: number;
    machine: string;
    processName: string;
    eligibleLoss: number;
    description: string;
    parameters: ProcessParameter[];
}

export const ProcessRecipeInnerColumns = (): ColumnsType<MachineProcessDataType> => {
    // This function can be used to handle actions like editing a specific row or parameter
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

    const nestedColumns: ColumnsType<ProcessParameter> = [
        {
            title: 'Parameter Name',
            dataIndex: 'parameterName',
            key: 'parameterName',
        },
        {
            title: 'UOM',
            dataIndex: 'uom',
            key: 'uom',
        },
        {
            title: 'UCL',
            dataIndex: 'ucl',
            key: 'ucl',
        },
        {
            title: 'LCL',
            dataIndex: 'lcl',
            key: 'lcl',
        },
        {
            title: 'Deviation Allowed',
            dataIndex: 'deviationAllowed',
            key: 'deviationAllowed',
            render: (value: boolean) => (value ? 'Yes' : 'No'),
        },

    ];

    return [

        {
            title: 'No.',
            dataIndex: 'srNo',
            key: 'srNo',
        },
        {
            title: 'Machine',
            dataIndex: 'machine',
            key: 'machine',
        },
        {
            title: 'Process Name',
            dataIndex: 'processName',
            key: 'processName',
        },
        {
            title: 'Eligible Loss (%)',
            dataIndex: 'eligibleLoss',
            key: 'eligibleLoss',
        },
        {
            title: 'Parameter Name',
            dataIndex: 'parameters',
            key: 'parameters',
            render: (value: any, record: any) => {
                return (
                    <div>
                        {value?.map((item: any, index: number) => (
                            <div key={index}>
                                {item?.parameterName}
                            </div>
                        ))}
                    </div>
                );
            }
        },
        {
            title: 'UOM',
            dataIndex: 'parameters',
            key: 'parameters',
            render: (value: any, record: any) => {
                return (
                    <div>
                        {value?.map((item: any, index: number) => (
                            <div key={index}>
                                {item?.uom}
                            </div>
                        ))}
                    </div>
                );
            }
        },
        {
            title: 'UCL',
            dataIndex: 'parameters',
            key: 'parameters',
            render: (value: any, record: any) => {
                return (
                    <div>
                        {value?.map((item: any, index: number) => (
                            <div key={index}>
                                {item?.ucl}
                            </div>
                        ))}
                    </div>
                );
            }
        },
        {
            title: 'LCL',
            dataIndex: 'parameters',
            key: 'parameters',
            render: (value: any, record: any) => {
                return (
                    <div>
                        {value?.map((item: any, index: number) => (
                            <div key={index}>
                                {item?.lcl}
                            </div>
                        ))}
                    </div>
                );
            }
        },
        {
            title: 'Deviation Allowed',
            dataIndex: 'deviationAllowed',
            key: 'deviationAllowed',
            render: (value: boolean) => (value ? 'Yes' : 'No'),
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
        },

    ];
};
