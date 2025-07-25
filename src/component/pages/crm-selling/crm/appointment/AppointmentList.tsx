// src/component/pages/crm/appointment/AppointmentList.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { Form, Layout, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { AppointmentColumns } from '@/component/columns/crm-selling/AppointmentColumn'; // Import Appointment columns
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_APPOINTMENT_ITEMS } from '@/dummyData'; // Import Appointment dummy data
import { addCloseModal, addOpenModal, reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import { usePathname, useRouter } from 'next/navigation';
import CrmCommonHeader from '../../CrmCommonHeader';
import CrmFilter from '../../CrmFilter';
import SideFilterPanel from '../../CrmSideFilter';
import AppointmentQuickAddForm from '@/component/forms/crm-selling/AppointmentQuickAddForm';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import CrmCommonModal from '../../CrmCommonModal';

const AppointmentList = () => {
    const [form] = Form.useForm();
    const { eventType, selectedData, } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(DUMMY_APPOINTMENT_ITEMS); // Use Appointment dummy data
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const modals = useSelector((state: any) => state.modals) || {};

    useEffect(() => {
        form.resetFields();
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.APPOINTMENT })); // Set current module to APPOINTMENT
    }, [eventType, pathname, dispatch]);

    useEffect(() => {
        if (modals?.crmCommonModal && form && selectedData) {
            form.setFieldsValue(selectedData);
        } else {
            form.resetFields();
        }
    }, [selectedData, form, modals?.crmCommonModal])
    const handleSaveInlineEdit = async (updatedRecord: any) => {
        // Simulate an API call to save the data
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setTableData(prevData =>
                    prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                message.success(`Data for ${updatedRecord.customerName} saved successfully!`);
                resolve();
            }, 500);
        });
    };

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };
    const router = useRouter()
    const manageRedirection = (event: string) => {

        dispatch(reduxSliceData({ key: 'eventType', data: event }))
        dispatch(addCloseModal('crmCommonModal'));
        selectedData?.id && event === COMMON_TEXTS.EDIT ? router.push(`/appointment/${event}/${selectedData?.id}`) : router.push(`/appointment/${event}`)
    }

    const onFinish = () => {
        message.success('Form submitted successfully!');
        dispatch(addOpenModal('crmCommonModal'));
    };
    const handleClick = (eventType: string, record: any = null) => {
        console.log(record, 'record');

        dispatch(reduxSliceData({ key: 'eventType', data: eventType }))
        if (eventType === COMMON_TEXTS.DELETE) {
            dispatch(
                reduxSliceData({ key: 'deleteModalId', data: record?.id })
            );
            dispatch(addOpenModal('deleteModal'));
        } else {
            eventType === COMMON_TEXTS.EDIT ?
                dispatch(reduxSliceData({ key: 'selectedData', data: record })) :
                dispatch(reduxSliceData({ key: 'selectedData', data: null }))
            dispatch(addOpenModal('crmCommonModal'));
        }
    }
    return (
        <>
            <CrmCommonHeader addBtnTitle="Add Appointment" isMajorModal={true} handleAddForm={() => handleClick(COMMON_TEXTS.ADD)} />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                {/* Sidebar Filters */}
                <SideFilterPanel />
                {/* Main Content */}
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CrmFilter />
                    {/* If you have a delete modal, render it here, e.g.:
                    {deleteModalId && <DeleteModal deleteUrl={service?.API_URL?.appointmentList?.listing} />}
                    */}
                    <CommonTableComponent
                        columns={AppointmentColumns({ handleClick: handleClick })}
                        data={tableData}
                        allowInlineEdit={false} // Set to true if you want inline editing on the listing page
                        onSaveInlineEdit={handleSaveInlineEdit}
                        allowRowSelect={true}
                        onRowSelect={handleRowSelect}
                        selectedRowKeys={selectedKeys}
                    />
                </Form>
            </Layout>
            <CrmCommonModal
                form={form}
                onFinish={onFinish}
                modalOpenKey="crmCommonModal"
                className="Testing"
                buttonText={
                    ['', 'Save']
                }
                title={`${capitalizeFirstLetter(eventType)} Appointment`}
                body={
                    AppointmentQuickAddForm()
                }
                isMajorModal={true}
                handleEditForm={() => manageRedirection(eventType)}
            />
        </>
    );
};

export default AppointmentList;