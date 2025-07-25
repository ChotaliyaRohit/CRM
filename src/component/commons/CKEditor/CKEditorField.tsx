import React from 'react';
import { Form, FormItemProps } from 'antd/es';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

interface CKEditorFieldProps extends Omit<FormItemProps, 'children'> {
    name: string;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    height?: string | number;
    onChange?: (value: string) => void;
    value?: string;
}

const CKEditorField: React.FC<CKEditorFieldProps> = ({
    name,
    label,
    placeholder = 'Enter text...',
    disabled = false,
    height = '800px',
    onChange,
    value,
    ...rest
}) => {
    return (
        <Form.Item name={name} label={label} {...rest}>
            <div className="border rounded-md shadow-sm overflow-hidden">
                <CKEditor
                    editor={ClassicEditor}
                    data={value || ''}
                    disabled={disabled}
                    onChange={(_, editor) => {
                        const data = editor.getData();
                        onChange?.(data);
                    }}
                    config={{
                        placeholder: placeholder,
                    }}
                />
            </div>
        </Form.Item>
    );
};

export default CKEditorField;
