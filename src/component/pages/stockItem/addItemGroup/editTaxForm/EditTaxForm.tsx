import InputBox from '@/component/commons/commonInput/Input'
import SelectBox from '@/component/commons/selectbox/selectbox'
import { dltIcon } from '@/utils/icons/icons'
import { Button, Form } from 'antd'
import React from 'react'

const EditTaxForm = () => {
  return (
  <div className="p-5 shadow-md">
      {/* Action Buttons */}
      <div className="flex justify-end items-center mb-4">
        <div className="flex gap-3">
          <Button className="btn-outline">{dltIcon}</Button>
          <Button className="btn-outline">Insert Above</Button>
          <Button className="btn-outline">Insert Below</Button>
          <Button className="btn-outline">Duplicate</Button>
          <Button className="btn-outline">Move</Button>
        </div>
      </div>

      <Form layout="vertical">
        <div className="grid grid-cols-3 gap-4">
          <SelectBox
            label="Item Tax Template"
            name="itemTaxTemplate"
            keyField="value"
            valueField="label"
            mode={false}
            required
            selectOptions={[
              { value: 'Smart', label: 'Smart' },
              { value: 'GST', label: 'GST' },
              { value: 'VAT', label: 'VAT' },
            ]}
            selectPlaceholder="Select template"
          />

          <SelectBox
            label="Tax Category"
            name="taxCategory"
            keyField="value"
            valueField="label"
            mode={false}
            required
            selectOptions={[
              { value: 'Stores-S', label: 'Stores - S' },
              { value: 'Central-S', label: 'Central - S' },
            ]}
            selectPlaceholder="Select category"
          />

          <InputBox
            label="Valid From"
            name="validFrom"
            required={false}
            inputPlaceholder="Enter value"
          />

          <InputBox
            label="Minimum Net Rate"
            name="minNetRate"
            required={false}
            inputPlaceholder="Enter minimum net rate"
          />

          <InputBox
            label="Maximum Net Rate"
            name="maxNetRate"
            required={false}
            inputPlaceholder="Enter maximum net rate"
          />
        </div>
      </Form>
    </div> 
  )
}

export default EditTaxForm