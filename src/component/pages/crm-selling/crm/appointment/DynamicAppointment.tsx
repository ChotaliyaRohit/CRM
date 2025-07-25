// src/component/pages/crm/appointment/DynamicAppointment.tsx
'use client'

import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import CrmCommonHeader from '../../CrmCommonHeader';

const DynamicAppointment = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.APPOINTMENT })); // Set current module
    }, [eventType, pathname, dispatch]);

    return (
        <>
            <CrmCommonHeader isDynamicRoute={true} breadCum={capitalizeFirstLetter(eventType)} />
            <TabWiseCrmModules fromModule={MODULES.APPOINTMENT} defaultKey='appointment-details' /> {/* Default tab for Appointment */}
        </>
    )
}

export default DynamicAppointment;