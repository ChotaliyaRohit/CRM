
'use client'

import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import CrmCommonHeader from '../../CrmCommonHeader';

const DynamicCatalog = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname()
    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CATALOG }))
    }, [eventType, pathname])

    return (
        <>
            <CrmCommonHeader isDynamicRoute={true} breadCum={capitalizeFirstLetter(eventType)} />
            <TabWiseCrmModules fromModule={MODULES.CATALOG} defaultKey='catalog-product-details' />
        </>
    )
}

export default DynamicCatalog