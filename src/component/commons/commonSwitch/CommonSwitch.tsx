import React from 'react';
import { Form, Switch } from 'antd/es';
import { useSelector } from 'react-redux';

interface CommonSwitchProps {
  label: string;
  name: string;
  checkedChildren: string;
  unCheckedChildren: string;
  handleSwitchChange?: (checked: boolean) => void;
  initialValue?: boolean;
}

const CommonSwitch: React.FC<CommonSwitchProps> = ({
  label,
  name,
  checkedChildren,
  unCheckedChildren,
  handleSwitchChange,
  initialValue = true,
}) => {
  const { unitStatus = true, machineMainCategoryStatus = true, workCenterTypeStatus = true } = useSelector((state: any) => state.reduxData);


  const stopPropagation = (event: React.MouseEvent<HTMLLabelElement>) => {
    event.stopPropagation();
  };
  return (
    <Form.Item
      label={<label onClick={stopPropagation}>
        {label}
      </label>}
      name={name}
      valuePropName="checked"
      className="form-item"
      initialValue={initialValue}
    >
      <Switch
        defaultChecked
        checkedChildren={checkedChildren}
        unCheckedChildren={unCheckedChildren}
        onChange={handleSwitchChange}
        disabled={(!unitStatus || !machineMainCategoryStatus || !workCenterTypeStatus)}
      />
    </Form.Item>
  );
};

export default CommonSwitch;
