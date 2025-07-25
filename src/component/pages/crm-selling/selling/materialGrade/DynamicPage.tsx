// src/component/pages/crm/materialGrade/DynamicMaterialGrade.tsx
'use client';

import { DUMMY_MATERIAL_GRADE_ITEMS } from "@/dummyData";
import { reduxSliceData } from "@/redux/features/reduxData";
import { MODULES } from "@/utils/enums";
import { capitalizeFirstLetter } from "@/utils/functions/commonFunction";
import { Spin } from "antd/es";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CrmCommonHeader from "../../CrmCommonHeader";
import { TabWiseCrmModules } from "../../TabWiseCrmModules";


interface DynamicPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'QUO001' or 'new')
    };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const { eventType } = useSelector((state: any) => state.reduxData);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MATERIAL_GRADE }));

        const fetchInitialPageData = async () => {
            setLoading(true);
            const data = DUMMY_MATERIAL_GRADE_ITEMS.find(item => item.materialGradeId === id); // Assuming 'materialGradeId' is the ID
            // if (!data && id !== 'new') {
            //     message.error('Material Grade not found!');
            //     router.push('/crm/material_grade');
            // }
            setLoading(false);
        };

        fetchInitialPageData();
    }, [id, dispatch, router]);

    return (
        <>
            <CrmCommonHeader
                isDynamicRoute={true}
                breadCum={capitalizeFirstLetter(eventType)}
            />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <TabWiseCrmModules fromModule={MODULES.MATERIAL_GRADE} defaultKey="material-grade-details" />
            )}
        </>
    );
};

export default DynamicPage;