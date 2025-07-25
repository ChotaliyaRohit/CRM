import React, { useEffect } from 'react';
import { DatePicker, Form, Space } from 'antd/es';
import type { DatePickerProps } from 'antd/es';

const { RangePicker } = DatePicker;

interface DatepickerProps {
  label?: string;
  name: string;
  format?: string;
  showTime?: boolean;
  className?: string;
  placeholder?: string;
  required?: boolean; // Correct the type here
  handleChange?: any;
  onOk?: DatePickerProps['onOk'];
  disabled?: boolean
  disabledDate?: any
}

const Datepicker: React.FC<DatepickerProps> = ({
  label,
  name,
  format = 'YYYY-MM-DD HH:mm:ss',
  showTime,
  className = '',
  handleChange,
  placeholder,
  required,
  onOk,
  disabled,
  disabledDate
}) => {
  return (
    <Space direction="vertical">
      <Form.Item
        label={label}
        name={name}
        rules={[{ required, message: 'This field is required' }]}
        className="form-item"
      >
        <DatePicker
          disabled={disabled}
          className="date-picker"
          format={format}
          disabledDate={disabledDate}
          placeholder={placeholder}
          showTime={showTime ? { format: 'HH:mm:ss' } : showTime}
          onChange={handleChange}
        />
      </Form.Item>
    </Space>
  );
};

export default Datepicker;
