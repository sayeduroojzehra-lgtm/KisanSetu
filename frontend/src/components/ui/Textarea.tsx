import type { TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import { Field, CONTROL_CLASS, CONTROL_ERROR_CLASS } from './Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export default function Textarea({ label, hint, error, required, className, ...rest }: TextareaProps) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      <textarea
        className={cn((error ? CONTROL_ERROR_CLASS : CONTROL_CLASS) + ' min-h-[80px] resize-y', className)}
        {...rest}
      />
    </Field>
  );
}
