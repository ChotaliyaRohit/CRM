'use client'
import { MODULES } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import CrmCommonHeader from '../../CrmCommonHeader';
import { Form } from 'antd/es';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import { reduxSliceData } from '@/redux/features/reduxData';

interface LeadSourceDetailsPageProps {
    params: {
        id: string | null;
    };
}

const DynamicLead: React.FC<LeadSourceDetailsPageProps> = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD }));
    }, [form, router]);


    return (
        <>
            <CrmCommonHeader isDynamicRoute fromModule={MODULES.LEAD} />
            <TabWiseCrmModules fromModule={MODULES.LEAD} defaultKey={MODULES.LEAD_DETAILS} />
        </>
    );
};

export default DynamicLead;