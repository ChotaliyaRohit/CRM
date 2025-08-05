import React, { useState } from 'react';
import { SPACE_REGEXP } from '@/utils/regExp';
import { FormItemProps, SelectProps, Form, Select } from 'antd/es';

interface SelectBoxProps extends FormItemProps {
  selectOptions: SelectProps['options'];
  selectDefaultValue?: SelectProps['defaultValue'];
  selectPlaceholder?: SelectProps['placeholder'];
  keyField: string;
  valueField: string;
  required?: any;
  mode?: any;
  handleMultiSelectChange?: any;
  restWorkCenterField?: any;
  disabled?: boolean;
  empCodeField?: any,
  maxCount?: any
  allowClear?: any,
  allowSearch?: boolean
  labelIcon?:any
}

const SelectBox: React.FC<SelectBoxProps> = ({
  label,
  name,
  rules,
  selectOptions,
  selectDefaultValue,
  selectPlaceholder,
  keyField,
  valueField,
  mode,
  required,
  handleMultiSelectChange,
  restWorkCenterField,
  disabled,
  empCodeField,
  maxCount,
  allowClear = true,
  allowSearch = true,
  labelIcon,
  ...props
}) => {
  const [searchValue, setSearchValue] = useState('');
  // Map the options to the required format
  const mappedOptions = selectOptions?.map((item) => (
    {
      value: item[keyField],
      label: (
        <span style={{ color: item['disabledShift'] ? 'red' : 'black' }}>
          {empCodeField ? (
            <>
              {item[valueField]}{' '}
              <span style={{ color: '#76adef' }}>({item[empCodeField]})</span>
            </>
          ) : (
            item[valueField]
          )}
        </span>
      ),
      disabled: item['disabled'] ? item['disabled'] : false,
    }));

  const getOptionText = (label: React.ReactNode): string => {
    if (typeof label === 'string') {
      return label;
    }

    if (typeof label === 'object' && label !== null && 'props' in label) {
      // Check for children in props
      const child = (label as any)?.props?.children;

      // If child is a string, return it directly
      if (typeof child === 'string') {
        return child;
      }

      // If child itself has props, check for nested children
      if (typeof child === 'object' && child !== null && 'props' in child) {
        const nestedChild = (child as any)?.props?.children;
        return nestedChild?.toString() ?? '';
      }
    }

    // Default return for unsupported types or missing data
    return '';
  };


  return (
    <Form.Item
      {...restWorkCenterField}
      label={labelIcon && <span>{labelIcon}{label}</span>}
      
      name={name}
      rules={rules || [{ required, message: 'This field is required' }]}
      {...props}
      className="form-item"
    >
     
      <Select
      
        allowClear={allowClear}
        {...(maxCount && { maxCount })}
        disabled={!!disabled}
        mode={mode && 'multiple'}
        className={mode ? 'form-multi-select' : ''}
        defaultValue={selectDefaultValue}
        placeholder={selectPlaceholder}
        options={mappedOptions}
        onChange={handleMultiSelectChange}
        showSearch={allowSearch}
        filterOption={(input, option) =>
          getOptionText(option?.label).toLowerCase().includes(input.toLowerCase())
        }
        searchValue={searchValue}
        onSearch={(value) => {
          const cleaned = value.replace(SPACE_REGEXP, '');
          setSearchValue(cleaned);
        }}
        suffixIcon={null}
        onInputKeyDown={(e: any) => {
          if (e.key === ' ' && e?.target?.selectionStart === 0 && e?.target?.value?.length > 0 && /[a-zA-Z]/.test(e?.target?.value)) {
            e.preventDefault();
            return;
          }
          if (e.key === ' ' && e?.target?.selectionStart === 0 && !e?.target?.value?.length) {
            e.preventDefault();
          }

        }}
      // onBlur={() => {
      //   setSearchValue('');
      // }}
      />

    </Form.Item>
  );
};

export default SelectBox;
