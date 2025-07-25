import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { Divider } from 'antd';
import React from 'react';

const TaxTab: React.FC = () => {
    return (
            <div className=''>
                <div className="grid grid-cols-3 gap-4">
                    <InputBox
                              label="Tax ID"
                              name="Tax ID"
                              required={false}
                              inputPlaceholder="Tax ID"
                              validateAsNumber={false}
                              validateAsString={false}
                              max={20}
                            />
                    <SelectBox
                        label="Tax Category"
                        name="TaxCategory"
                        keyField="value"
                        valueField="label"
                        selectOptions={[
                                    { value: 'Category 1', label: 'Category 1' },
                                    { value: 'Category 2', label: 'Category 2' },
                                ]}
                        selectPlaceholder="Tax Category"
                    />
                </div>
                <div className="grid grid-cols-3 gap-4 mt-3">
                    <SelectBox
                        label="Tax Withholding Category"
                        name="WithholdingCategory"
                        keyField="value"
                        valueField="label"
                        selectOptions={[
                                    { value: 'Withholding Category 1', label: 'Withholding Category 1' },
                                    { value: 'Withholding Category 2', label: 'Withholding Category 2' },
                                ]}
                        selectPlaceholder="Tax Withholding Category"
                    />
                </div>
            </div>
    );
};

export default TaxTab;