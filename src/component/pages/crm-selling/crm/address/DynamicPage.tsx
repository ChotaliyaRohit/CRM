'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Spin } from 'antd/es'; // Keep Form, Spin, message, Button for overall page management
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
// import CustomerDetailsForm from '@/component/forms/CustomerDetailsForm'; // This will now be rendered via TabWiseCrmModules
// import { DUMMY_CUSTOMER_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction'; // Import if not already
import { TabWiseCrmModules } from '../../TabWiseCrmModules'; // Import TabWiseCrmModules

interface DynamicCustomerPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'CUST001' or 'new')
    };
}

const DynamicPage: React.FC<DynamicCustomerPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    // const [form] = Form.useForm(); // This form instance will be managed by TabWiseCrmModules per tab
    const [loading, setLoading] = useState(false); // Keep loading state for initial data fetch
    const { eventType } = useSelector((state: any) => state.reduxData); // Get eventType for breadcrumb

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CUSTOMER }));

        // Simulate fetching data for the page.
        // In a real app, this data would then be used to set initial values for forms in TabWiseCrmModules
        // or passed down as props.
        const fetchInitialPageData = async () => {
            setLoading(true);
            // Example: If you need to load a single "Customer" object and then populate multiple forms
            // const data = DUMMY_CUSTOMER_ITEMS.find(customer => customer.id === id);
            // if (!data && id !== 'new') {
            //     message.error('Customer not found!');
            //     router.push('/crm/customer');
            // }
            // You might need to set form values here if not handled by TabWiseCrmModules's individual forms
            // For now, assuming TabWiseCrmModules components handle their own data fetching/initialization
            setLoading(false);
        };

        fetchInitialPageData();
    }, [id, dispatch, router]);

    return (
        <>
            <CrmCommonHeader
                isDynamicRoute={true}
                breadCum={capitalizeFirstLetter(eventType || (id === 'new' ? 'New' : 'View'))} // Adjust breadcrumb based on eventType or id
            // Add save button here if you want a global save, and pass an onSave handler
            // onSave={() => console.log("Global Save Clicked")} // This would need to trigger form submission within TabWiseCrmModules
            />
            {/* <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'> */}
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                // This is where TabWiseCrmModules comes in
                <TabWiseCrmModules fromModule={MODULES.CUSTOMER} defaultKey="customer-details" />
            )}
            {/* </Layout> */}
        </>
    );
};

export default DynamicPage;