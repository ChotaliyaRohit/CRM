import SelectBox from "@/component/commons/selectbox/selectbox";
import InputBox from "@/component/commons/commonInput/Input";
import { Button, Form } from "antd";
import { followUpOptions } from "@/utils/constant";

const FollowUpForm = () => {
  return (
    <Form layout="vertical" className="p-4">
      <div className="grid grid-cols-1 gap-4">
        {/* Follow Up Type */}
        <SelectBox
          label="Follow Up Type"
          name="followUpType"
          keyField="value"
          valueField="label"
          required
          selectOptions={followUpOptions}
          selectPlaceholder="Pricing/Closure/Classification"
        />

        
        <InputBox
          label="Reason"
          name="reason"
          inputPlaceholder="Enter Reason"
          isTextArea 
          max={200}
        />
      </div>

     
    </Form>
  );
};

export default FollowUpForm;
