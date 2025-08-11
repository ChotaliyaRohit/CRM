import React, { useState } from 'react';
import { Form, Typography, Skeleton, Switch } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import FilterModal from '@/component/commons/modal/FilterModal';
import { addOpenModal } from '@/redux/features/reduxData';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { COMMON_TEXTS } from '@/utils/enums';
import { DUMMY_PROCESS_RECIPE_INNER_DATA } from '@/dummyData';
import { ProcessRecipeInnerColumns } from '@/component/columns/crm-selling/ProcessRecipeInnerColums';
import ProcessRecipeInnerModalFields from './ProcessRecipeInnerModalFields';

const { Title } = Typography;

interface ParameterFormProps {
  form: any;
  disabled: boolean;
}

const ProcessRecipeMasterForm: React.FC<ParameterFormProps> = ({ form, disabled }) => {
  const dispatch = useDispatch(); // Ensure useDispatch is defined here
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const { currentPageMode = null } = useSelector((state: any) => state.reduxData);
  const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
    setSelectedKeys(selectedRowKeys);
  };
  const onInlineEditClick = async (updatedRecord: any) => {
    dispatch(addOpenModal('filterModal')); // Using 'filterModal' as a generic name for now
  }; return (
    <div >
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-6">
        <Skeleton active={true} loading={false}>
          {/* Left Column */}
          <InputBox
            disabled={disabled}
            label="Parameter Name"
            name="parameterName"
            inputPlaceholder="Parameter Name"
            required
            rules={[{ required: true, message: 'Parameter Name is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Instrument"
            name="instrument"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Instrument 1', label: 'Instrument 1' },
              { value: 'Instrument 2', label: 'Instrument 2' },
              { value: 'Instrument 3', label: 'Instrument 3' },
            ]}
            selectPlaceholder="Select Instrument"
            required
            rules={[{ required: true, message: 'Instrument is required!' }]}
          />
        </Skeleton>
        <Skeleton active={true} loading={false}>
          {/* Right Column */}
          <InputBox
            disabled={disabled}
            label="Description"
            name="description"
            isTextArea
            rows={2}
            autoSize={{ minRows: 2, maxRows: 4 }}
            inputPlaceholder="Description"
            required
            rules={[{ required: true, message: 'Description is required!' }]}
          />
          <Form.Item name="status" label="Status" valuePropName="checked" required>
            <Switch disabled={disabled} />
          </Form.Item>
        </Skeleton>
      </div>
      <Title level={4} style={{ marginBottom: "1.5rem" }}>Manage Process</Title>
      <CommonTableComponent
        selectedRowKeys={selectedKeys}
        onRowSelect={handleRowSelect}
        columns={ProcessRecipeInnerColumns()} data={DUMMY_PROCESS_RECIPE_INNER_DATA}
        allowInlineEdit={currentPageMode !== COMMON_TEXTS.VIEW && true}
        onInlineEditClick={onInlineEditClick}
        allowRowSelect={true} // Enable row selection 
      />

      <FilterModal
        className="edit-modal"
        title="Manage Process"
        body={
          ProcessRecipeInnerModalFields()
        }
        buttonText={['Cancel', 'Save']}
      />
    </div>
  );
};

export default ProcessRecipeMasterForm;
