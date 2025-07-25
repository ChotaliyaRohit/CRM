import CKEditorField from "@/component/commons/CKEditor/CKEditorField";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { Form } from "antd";



const TermsTab = () => {
    return (
        <>
            <div className='grid grid-cols-2 gap-4'>
                <div>
                    <Form.Item className='form-item'>
                        <label >Terms</label>
                    </Form.Item>
                    <SelectBox
                        name="terms"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={false}
                        selectOptions={[
                            { value: 'Terms', label: 'Terms' },
                            { value: 'R96RTHJ-250IOPole-2', label: 'RTHJ-250IOP9-2' },
                        ]}
                        selectPlaceholder="Terms"
                    />

                </div>
            </div>

            <div className='grid grid-cols-2 gap-4' style={{ marginTop: "25px", }}>
                <div className='form-item'>
                    <CKEditorField
                        name="termsContent"
                        label="Terms and Condition Content"
                        placeholder="Write your terms here..."
                    />
                </div>
            </div>
        </>
    );
};

export default TermsTab;
