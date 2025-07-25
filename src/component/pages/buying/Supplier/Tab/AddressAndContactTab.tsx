import SelectBox from '@/component/commons/selectbox/selectbox';
import { Divider } from 'antd';
import React from 'react';

const AddressAndContactTab: React.FC = () => {
    return (
            <div className=''>
                <div className="grid grid-cols-3 gap-4">
                    <div>
                    <SelectBox
                        label="Supplier Primary Address"
                        name="SupplierPrimaryAddress"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder="Search or create"
                    />
                    <p className='mt-1'>Re-select, if the chosen address is edited after save</p>
                    </div>

                    <div>
                    <SelectBox
                        label="Supplier Primary Contact"
                        name="SupplierPrimaryContact"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder="Supplier Primary Contact"
                    />
                    <p className='mt-1'>Re-select, if the chosen contact is edited after save</p>
                    </div>
                </div>
            </div>
    );
};

export default AddressAndContactTab;