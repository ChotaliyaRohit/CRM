// src/component/pages/crm/newsletter/DynamicNewsletter.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { Form } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { DUMMY_NEWSLETTER_ITEMS } from '@/dummyData';
import { MODULES } from '@/utils/enums';
import { reduxSliceData } from '@/redux/features/reduxData';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
interface DynamicNewsLetterProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'CAMP001' or 'new')
    };
}

const DynamicNewsLetter: React.FC<DynamicNewsLetterProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [newsletterData, setNewsletterData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.NEWS_LETTER }));
        const fetchNewsletter = async () => {
            setLoading(true);
            const data = DUMMY_NEWSLETTER_ITEMS.find(newsletter => newsletter.id === id);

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
            <CrmCommonHeader addBtnTitle={id === 'new' ? 'Add Newsletter' : 'Edit Newsletter'} showAddButton={false} />
            <TabWiseCrmModules fromModule={MODULES.NEWS_LETTER} defaultKey='newsletter-details' /> {/* Default tab for Appointment */}
        </>
    )
}

export default DynamicNewsLetter;