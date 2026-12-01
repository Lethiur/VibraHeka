import React from 'react';
import PrimaryTextInput from '@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput';

interface EditableFieldProps {
    label: string;
    name: string;
    value: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    isEditing: boolean;
    type?: string;
    as?: React.ElementType; // For 'textarea'
    rows?: number;
    required?: boolean;
    className?: string;
    helpText?: string;
    error?: string;
}

const EditableField: React.FC<EditableFieldProps> = ({
    label,
    name,
    value,
    onChange,
    isEditing,
    type = 'text',
    as,
    rows,
    required,
    className,
    error
}) => {
    if (isEditing) {
        return (
            <PrimaryTextInput
                label={label}
                name={name}
                onChange={onChange || (() => {})}
                disabled={!isEditing}
                as={as}
                error={error}
                type={type}
                rows={rows}
                required={required}
                className={className}
                placeholder={value}
            />
        );
    }

    // Public view mode (Text only)
    return (
        <div className={`vh-profile-field ${className || ''}`}>
            <span className="vh-profile-field__label">{label}</span>
            <div className="vh-profile-field__value">
                {value || <span className="vh-profile-field__empty">Sin especificar</span>}
            </div>
        </div>
    );
};

export default EditableField;
