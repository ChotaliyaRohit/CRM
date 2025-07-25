// src/component/pages/crm/newsletter/DynamicNewsletter.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { DUMMY_CONTRACT_TEMPLATE_ITEMS, DUMMY_NEWSLETTER_ITEMS } from '@/dummyData';
import { MODULES } from '@/utils/enums';
import { reduxSliceData } from '@/redux/features/reduxData';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import { formatModuleName } from '@/utils/functions/commonFunction';
interface DynamicNewsLetterProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'CAMP001' or 'new')
    };
}

const DynamicContractTemplate: React.FC<DynamicNewsLetterProps> = ({ params }) => {
    const { currentModule } = useSelector((state: any) => state.reduxData);
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [newsletterData, setNewsletterData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CONTRACT_TEMPLATE }));
        const fetchNewsletter = async () => {
            setLoading(true);
            const data = DUMMY_CONTRACT_TEMPLATE_ITEMS.find(newsletter => newsletter.id === id);

            if (data) {
                setNewsletterData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setNewsletterData({});
                form.resetFields();
            } else {
                // message.error('Newsletter not found!');
                // router.push('/crm/newsletter');
            }
            setLoading(false);
        };

        fetchNewsletter();
    }, [id, dispatch, form, router]);

    return (
        <>
            <CrmCommonHeader addBtnTitle={formatModuleName(currentModule)} showAddButton={false} isDynamicRoute={true} />
            <TabWiseCrmModules fromModule={MODULES.CONTRACT_TEMPLATE} defaultKey="contract-template-details" /> {/* Default tab for Appointment */}
        </>
    )
}

export default DynamicContractTemplate;