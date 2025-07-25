import InputBox from "@/component/commons/commonInput/Input";
import { Skeleton } from "antd/es";


const ProspectAddressContactForm: React.FC<any> = () => {
    return (
        <>
            <h2 className='form-title'>Address & Contact</h2>
            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Address Line 1"
                        name="addressLine1"
                        inputPlaceholder="Enter address line 1"
                        max={200}
                    />
                    <InputBox
                        label="Address Line 2"
                        name="addressLine2"
                        inputPlaceholder="Enter address line 2"
                        max={200}
                    />
                    <InputBox
                        label="City"
                        name="city"
                        inputPlaceholder="Enter city"
                        max={100}
                    />
                    <InputBox
                        label="State"
                        name="state"
                        inputPlaceholder="Enter state"
                        max={100}
                    />
                    <InputBox
                        label="Country"
                        name="country"
                        inputPlaceholder="Enter country"
                        max={100}
                    />
                    <InputBox
                        label="Postal Code"
                        name="postalCode"
                        inputPlaceholder="Enter postal code"
                        max={20}
                    />
                    <InputBox
                        label="Primary Email"
                        name="primaryEmail"
                        inputPlaceholder="Enter primary email"
                        rules={[{ type: 'email', message: 'Please enter a valid email!' }]}
                        max={100}
                    />
                    <InputBox
                        label="Primary Phone"
                        name="primaryPhone"
                        inputPlaceholder="Enter primary phone number"
                        max={50}
                    />
                </Skeleton>
            </div>
        </>
    );
};

export default ProspectAddressContactForm;