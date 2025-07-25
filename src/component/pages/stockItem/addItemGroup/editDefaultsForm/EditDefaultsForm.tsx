import InputBox from '@/component/commons/commonInput/Input'
import SelectBox from '@/component/commons/selectbox/selectbox'
import { dltIcon } from '@/utils/icons/icons'
import { Button, Form } from 'antd'
import React from 'react'

const EditDefaultsForm = () => {
  return (
   <div className="p-5 shadow-md">
      {/* Action buttons */}
      <div className="flex justify-end items-center mb-4">
        <div className="flex gap-3">
          <Button className="btn-outline">{dltIcon}</Button>
          <Button className="btn-outline">Insert Below</Button>
          <Button className="btn-outline">Insert Above</Button>
          <Button className="btn-outline">Duplicate</Button>
          <Button className="btn-outline">Move</Button>
        </div>
      </div>

      <Form layout="vertical">
        {/* General Info */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <SelectBox
            label="Company"
            name="company"
            keyField="value"
            valueField="label"
            mode={false}
            required
            selectOptions={[
              { value: 'Smart', label: 'Smart' },
              { value: 'Other', label: 'Other' },
            ]}
            selectPlaceholder="Select Company"
          />

          <SelectBox
            label="Default Warehouse"
            name="defaultWarehouse"
            keyField="value"
            valueField="label"
            mode={false}
            required
            selectOptions={[
              { value: 'Stores-S', label: 'Stores - S' },
              { value: 'Main-WH', label: 'Main - WH' },
            ]}
            selectPlaceholder="Select Warehouse"
          />

          <InputBox
            label="Default Price List"
            name="defaultPriceList"
            required={false}
            inputPlaceholder="Enter price list"
          />

          <InputBox
            label="Conversion Factor"
            name="conversionFactor"
            required={false}
            inputPlaceholder="Enter conversion factor"
          />
        </div>

        {/* Purchase Defaults */}
        <h2 className="text-lg font-bold mb-2">Purchase Defaults</h2>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <InputBox
            label="Default Buying Cost Center"
            name="buyingCostCenter"
            required={false}
            inputPlaceholder="Enter buying cost center"
          />

          <InputBox
            label="Default Supplier"
            name="defaultSupplier"
            required={false}
            inputPlaceholder="Enter supplier"
          />

          <InputBox
            label="Default Expense Account"
            name="expenseAccount"
            required={false}
            inputPlaceholder="Enter expense account"
          />

          <InputBox
            label="Default Provisional Account"
            name="provisionalAccount"
            required={false}
            inputPlaceholder="Enter provisional account"
          />
        </div>

        {/* Sales Defaults */}
        <h2 className="text-lg font-bold mb-2">Sales Defaults</h2>
        <div className="grid grid-cols-3 gap-4">
          <InputBox
            label="Default Selling Cost Center"
            name="sellingCostCenter"
            required={false}
            inputPlaceholder="Enter selling cost center"
          />

          <InputBox
            label="Default Income Account"
            name="incomeAccount"
            required={false}
            inputPlaceholder="Enter income account"
          />
        </div>
      </Form>
    </div>  )
}

export default EditDefaultsForm