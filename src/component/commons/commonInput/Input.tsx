import React from 'react';
import { Form, Input } from 'antd';
import { FormItemProps } from 'antd/es/form';
import { InputProps } from 'antd/es/input';
import TextArea from 'antd/es/input/TextArea';

interface InputBoxProps extends FormItemProps {
  setIsButtonDisabled?: (disabled: boolean) => void; // Function to setIsButtonDisabled
  inputDefaultValue?: InputProps['defaultValue']
  inputPlaceholder?: InputProps['placeholder']
  required?: boolean
  validateAsNumber?: boolean
  validateAsString?: boolean // Flag to control string-only validation
  validateNoSpecialChars?: boolean // Flag to disallow special characters except hyphen
  disabled?: boolean
  restField?: any
  fieldKey?: any
  initialValue?: any
  props?: any
  value?: any
  rules?: any
  max?: Number,
  min?: Number,
  handleOnChange?: any
  style?: any
  isPassword?: boolean
  handleOnchangeUp?: any
  allowClear?: any
  AllowFloatValue?: boolean
  isTextArea?: boolean // New prop to determine if it's a TextArea
  rows?: number // Number of rows for the TextArea
  autoSize?: any
  onPressEnter?: any
  form?: any,
  suffix?: any,
  isEmail?: boolean
}

const InputBox: React.FC<InputBoxProps> = ({
  setIsButtonDisabled = () => { },
  label,
  name,
  rules = [], // Default to an empty array
  inputDefaultValue,
  inputPlaceholder,
  required,
  validateAsNumber,
  validateAsString, // Flag to control string-only validation
  validateNoSpecialChars, // Flag to disallow special characters except hyphen
  disabled,
  restField,
  initialValue,
  value,
  max,
  handleOnChange,
  style,
  isPassword,
  handleOnchangeUp,
  allowClear,
  AllowFloatValue = false,
  isTextArea, // Destructure the new prop,
  rows = 3, // Default rows set to 3
  autoSize = { minRows: 3, maxRows: 6 },
  onPressEnter,
  form,
  suffix,
  min,
  isEmail,
  ...props
}) => {
  const validationRules = [
    {
      required,
      message: 'This field is required',
    },
    validateAsString && {
      validator: (_: any, value: any) => {
        const isNumber = /\d/.test(value); // Check if the value contains any digit
        if (value && isNumber && name !== 'wcEfficiency') {
          return Promise.reject(
            new Error('Only strings are allowed, no numbers.')
          );
        }
        return Promise.resolve();
      },
    },
    validateAsNumber && {
      validator: (_: any, value: any) => {


        const isNumbers = /^\d+$/.test(value);
        if (value && value?.length > 0 && !isNumbers && !AllowFloatValue) {
          return Promise.reject(new Error('Allow valid number'));
        }

        return Promise.resolve();
      },
    },
    validateNoSpecialChars && {
      validator: (_: any, value: any) => {
        const hasSpecialChars = /[^a-zA-Z0-9-_ ]/.test(value); // Allows alphanumeric, hyphens (-), underscores (_), and spaces
        if (value && hasSpecialChars) {
          return Promise.reject(
            new Error('Special characters other than hyphen (-) and underscore (_) are not allowed.')
          );
        }
        return Promise.resolve();
      },
    },

    max && {
      validator: (_: any, value: any) => {
        // Only trigger the max error when the input exceeds the max length
        if (value && value.length > max) {
          return Promise.reject(new Error(`Maximum ${max} characters allowed`));
        }
        return Promise.resolve();
      },
    },
    min && {
      validator: (_: any, value: any) => {
        // Only trigger the max error when the input exceeds the max length
        if (value && value.length < min) {
          return Promise.reject(new Error(`Minimum ${min} characters allowed`));
        }
        return Promise.resolve();
      },
    },
    isEmail && {
      validator: (_: any, value: any) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (value && !emailRegex.test(value)) {
          return Promise.reject(new Error('Enter valid email'));
        }
        return Promise.resolve();
      }
    },
    ...rules, // Spread the user-defined rules here
  ].filter(Boolean); // Filter out undefined or false values

  const sanitizeLeadingSpace = (e: any) => {
    const val1 = e?.target?.value || '';
    const val = val1.trim();
    const input = e.target as HTMLInputElement;
    input.value = val;
    const trimmed = val.replace(/^\s+/, '');
    if (trimmed !== val && handleOnChange) {
      // trigger change manually with cleaned value
      const syntheticEvent = {
        ...e,
        target: {
          ...e.target,
          value: trimmed,
        },
      };
      handleOnChange(syntheticEvent);
    } else {
      handleOnChange?.(e);
    }
  };
  const handleKeyDown = (e: any) => {
    if (validateAsNumber && ["e", "E", "+", "-"].includes(e.key)) {
      e.preventDefault();
    }
    // Prevent space at beginning of input
    const inputValue = e?.target?.value || '';
    if (e.key === ' ' && e?.target?.selectionStart === 0) {
      e.preventDefault();
    }
    // Also block space at first character when it’s a letter (extra check for early typing case)
    if (
      e.key === ' ' &&
      e?.target?.selectionStart === 0 &&
      inputValue?.length > 0 &&
      /^[a-zA-Z]/.test(inputValue)
    ) {
      e.preventDefault();
    }
  };
  const handlePaste = (e: any) => {
    e.preventDefault();
    const clipboardData: any = e.clipboardData || window && typeof window !== 'undefined' && window.Clipboard;
    const pastedData = clipboardData.getData('Text').trim(); // Trim only leading/trailing

    const fieldName = name;
    const currentValue = form?.getFieldValue(fieldName) || '';
    const input = e.target;
    const { selectionStart, selectionEnd } = input;

    const newValue =
      currentValue.slice(0, selectionStart) +
      pastedData +
      currentValue.slice(selectionEnd);

    form.setFieldsValue({ [fieldName]: newValue });
    setIsButtonDisabled && setIsButtonDisabled(false)
  };

  return (
    <Form.Item
      {...restField}
      initialValue={initialValue || inputDefaultValue}
      label={label}
      name={name}
      rules={validationRules}
      className="form-item"
      style={style}
      {...props}
    >
      {isPassword ? (
        <Input.Password
          value={value}
          defaultValue={inputDefaultValue}
          placeholder={inputPlaceholder}
          className="form-input"
          disabled={disabled}
          onKeyDown={(e) => {
            if (e.key === ' ') {
              e.preventDefault();
            }
          }}
          onChange={handleOnChange}
        />
      ) : isTextArea ? ( // Check if isTextArea is true
        <TextArea
          value={value}
          defaultValue={inputDefaultValue}
          placeholder={inputPlaceholder}
          className="form-input"
          disabled={disabled}
          onChange={sanitizeLeadingSpace}
          onKeyUp={handleOnchangeUp}
          allowClear={allowClear}
          rows={rows} // Set default rows
          autoSize={autoSize} // Enable autosize
          style={{
            ...style,
            maxHeight: '200px', // Set a max height
            overflowY: 'auto',   // Enable vertical scroll if needed
          }}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <Input
          value={value}
          defaultValue={inputDefaultValue}
          placeholder={inputPlaceholder}
          className="form-input"
          type={validateAsNumber ? 'number' : 'text'}
          disabled={disabled}
          onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
          onChange={sanitizeLeadingSpace}
          onPressEnter={onPressEnter}
          onKeyUp={handleOnchangeUp}
          allowClear={allowClear}
          onKeyDown={handleKeyDown}
          {...(form ? { onPaste: handlePaste } : {})}
        />
      )}
    </Form.Item>
  );
};

export default InputBox;
