// src/component/pages/crm/appointment/DynamicAppointment.tsx
'use client'

import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import CrmCommonHeader from '../../CrmCommonHeader';
import { DUMMY_CAMPAIGN_ITEMS } from '@/dummyData';
import { Form } from 'antd/es';
interface EmailDynamicEmailCampaignProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'CAMP001' or 'new')
    };
}

const EmailDynamicEmailCampaign: React.FC<EmailDynamicEmailCampaignProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter(); const { eventType } = useSelector((state: any) => state.reduxData);
    const dispatch = useDispatch();
    const [form] = Form.useForm();

    const [loading, setLoading] = useState(false);

    const [campaignData, setCampaignData] = useState<any | null>(null);


    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.EMAIL_CAMPAIGN }));
        const fetchCampaign = async () => {
            setLoading(true);
            const data = DUMMY_CAMPAIGN_ITEMS.find(campaign => campaign.key === id);

            if (data) {
                setCampaignData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setCampaignData({});
                form.resetFields();
            } else {
                // message.error('Campaign not found!');
                // router.push('/crm/campaign');
            }
            setLoading(false);
        };

        fetchCampaign();
    }, [id, dispatch, form, router]);

    return (
        <>
            <CrmCommonHeader isDynamicRoute={true} breadCum={capitalizeFirstLetter(eventType)} />
            <TabWiseCrmModules fromModule={MODULES.EMAIL_CAMPAIGN} defaultKey='email-campaign-details' /> {/* Default tab for Appointment */}
        </>
    )
}

export default EmailDynamicEmailCampaign;