'use client';
import { MODULES } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CrmCommonHeader from '../../CrmCommonHeader';
import { message } from 'antd';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import { reduxSliceData } from '@/redux/features/reduxData';
import service from '@/component/commons/service/service';
import { useCrudOperations } from '@/utils/api/useCrudOperation';

interface LeadSourceDetailsPageProps {
    params: {
        id: string | null;
    };
}

const DynamicLead: React.FC<LeadSourceDetailsPageProps> = ({ params }) => {
    const dispatch = useDispatch();

    const { getData } = useCrudOperations(service.API_URL.leadStatus.listing);
    const { id = null } = params;

    const fetchAndCache = async (key: string, url: string) => {
        try {
            // if (!useSelector((state: any) => state.reduxData[key])?.length) {
            const data = await getData(url);
            dispatch(reduxSliceData({ key, data }));
            // }
        } catch (err) {
            dispatch(reduxSliceData({ key, data: [] }));
            message.error(`Failed to load ${key}.`);
            // router.push(`/${currentModule}`);
        }
    };

    // ✅ Load all dropdowns only once
    const preloadDropdowns = () => {
        fetchAndCache('leadSourceData', service.API_URL.leadSource.listing);
        fetchAndCache('leadStatusData', service.API_URL.leadStatus.listing);
        fetchAndCache('leadTypeData', service.API_URL.leadType.listing);
        fetchAndCache('marketSegmentData', service.API_URL.marketSegment.listing);
        fetchAndCache('leadSourceAttributesData', service.API_URL.leadSourceAttribute.listing);
        fetchAndCache('industryData', service.API_URL.industries.listing);
    };

    // ✅ Load dropdowns + lead details
    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD }));
        preloadDropdowns();

    }, [id]);

    return (
        <>
            <CrmCommonHeader isDynamicRoute fromModule={MODULES.LEAD} />
            <TabWiseCrmModules fromModule={MODULES.LEAD} defaultKey={MODULES.LEAD_DETAILS} />
        </>
    );
};

export default DynamicLead;
