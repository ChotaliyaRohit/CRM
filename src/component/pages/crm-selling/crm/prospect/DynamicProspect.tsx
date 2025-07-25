// src/component/pages/crm/prospect/DynamicProspect.tsx
'use client'

import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules'; // Path to your centralized tab module
import CrmCommonHeader from '../../CrmCommonHeader';

const DynamicProspect = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.PROSPECT })); // Set current module
    }, [eventType, pathname, dispatch]); // Add dispatch to dependency array

    return (
        <>
            <CrmCommonHeader isDynamicRoute={true} breadCum={capitalizeFirstLetter(eventType)} />

            <TabWiseCrmModules fromModule={MODULES.PROSPECT} defaultKey='prospect-overview' /> {/* Default tab for Prospect */}
        </>
    )
}

export default DynamicProspect;