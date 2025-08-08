// src/component/pages/masters/DynamicProcessRecipeMaster.tsx
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Form, Spin, message } from "antd/es";
import CrmCommonHeader from "@/component/pages/crm-selling/CrmCommonHeader";
import { DUMMY_PROCESSES } from "@/dummyData";
import { reduxSliceData } from "@/redux/features/reduxData";
import { COMMON_TEXTS, MODULES } from "@/utils/enums";
import CommonFormForTab from "@/component/commons/commonForm/CommonFormForTab";
import ProcessRecipeMasterForm from "@/component/forms/crm-selling/ProcessRecipeMasterForm";
import ProcessRecipeTable from "@/component/commons/processRecipe/ProcessRecipeTable";

interface DynamicPageProps {
  params: {
    id: string | null;
  };
}

const DynamicProcessRecipeMaster: React.FC<DynamicPageProps> = ({ params }) => {
  const { id } = params;
  const router = useRouter();
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(true);
  const [processData, setProcessRecipeData] = useState<any | null>(null);

  useEffect(() => {
    dispatch(
      reduxSliceData({ key: "currentModule", data: MODULES.PROCESS_MASTER })
    );
    const fetchProcessRecipe = async () => {
      setLoading(true);
      const data = DUMMY_PROCESSES.find((type) => type.key === id);

      if (data) {
        setProcessRecipeData(data);
        form.setFieldsValue(data);
      } else if (id === "new") {
        setProcessRecipeData({});
        form.resetFields();
      } else {
        // message.error('ProcessRecipe not found!');
        // router.push('/masters/process-master');
      }
      setLoading(false);
    };

    fetchProcessRecipe();
  }, [id, dispatch, form, router]);

  const onFinish = async (values: any) => {
    try {
      await form.validateFields();
      console.log("ProcessRecipe Master Form Data:", values);
      message.success("ProcessRecipe saved successfully!");
    } catch (errorInfo) {
      console.error("Validation Failed:", errorInfo);
      message.error("Please fill in all required fields.");
    }
  };

  const onFormFailed = (errorInfo: any) => {
    console.error("Form submission failed:", errorInfo);
    message.error("Form submission failed. Please check inputs.");
  };
  const { currentPageMode = null } = useSelector(
    (state: any) => state.reduxData
  );

  return (
    <>
      <CrmCommonHeader isDynamicRoute={true} />
      {loading && id !== "new" ? (
        <Spin
          size="large"
          className="flex justify-center items-center h-full"
        />
      ) : (
        <>
          <CommonFormForTab
            shouldButtonShow={currentPageMode !== COMMON_TEXTS.VIEW}
            initialValues={processData}
            onFinish={onFinish}
            form={form}
            body={
              <ProcessRecipeMasterForm
                form={form}
                disabled={currentPageMode === COMMON_TEXTS.VIEW}
              />
            }
            onFormSubmitFailed={onFormFailed}
            isProcessRecipe={true}
          />
          
        </>
      )}
    </>
  );
};

export default DynamicProcessRecipeMaster;
