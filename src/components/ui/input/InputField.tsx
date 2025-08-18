import React from 'react';

export type InputFieldVariant = 'filled' | 'outlined' | 'ghost';
export type InputFieldSize = 'sm' | 'md' | 'lg';

export interface InputFieldProps {
	value?: string;
	onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
	label?: string;
	placeholder?: string;
	helperText?: string;
	errorMessage?: string;
	disabled?: boolean;
	invalid?: boolean;
	variant?: InputFieldVariant;
	size?: InputFieldSize;
	type?: React.HTMLInputTypeAttribute;
	id?: string;
	name?: string;
	className?: string;
	loading?: boolean;
	clearable?: boolean;
	passwordToggle?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
	value,
	onChange,
	label,
	placeholder,
	helperText,
	errorMessage,
	disabled = false,
	invalid = false,
	variant = 'outlined',
	size = 'md',
	type = 'text',
	id,
	name,
	className,
	loading = false,
	clearable = false,
	passwordToggle = false,
}) => {
	const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);
	const inputId = React.useId();
	const resolvedId = id || inputId;
	const helperId = helperText ? `${resolvedId}-helper` : undefined;
	const errorId = errorMessage ? `${resolvedId}-error` : undefined;

	const showError = invalid && !!errorMessage;

	const sizeClasses: Record<InputFieldSize, string> = {
		sm: 'text-sm px-3 py-2 rounded-md',
		md: 'text-base px-3.5 py-2.5 rounded-lg',
		lg: 'text-lg px-4 py-3 rounded-xl',
	};

	const baseClasses = [
		'block w-full',
		'focus:outline-none',
		'placeholder:text-gray-400 dark:placeholder:text-gray-500',
		'disabled:opacity-50 disabled:cursor-not-allowed',
		'transition-colors',
	].join(' ');

	const variantClasses: Record<InputFieldVariant, string> = {
		filled:
			'bg-gray-100 dark:bg-gray-800 border-transparent focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400',
		outlined:
			'bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500',
		ghost:
			'bg-transparent border border-transparent focus:border-blue-500 focus:ring-1 focus:ring-blue-500',
	};

	const invalidClasses = showError
		? 'border-red-500 focus:border-red-500 focus:ring-red-500'
		: '';

	const inputType = passwordToggle ? (isPasswordVisible ? 'text' : 'password') : type;

	return (
		<div className={['w-full', className].filter(Boolean).join(' ')}>
			{label && (
				<label
					htmlFor={resolvedId}
					className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
				>
					{label}
				</label>
			)}
			<div className="relative">
				<input
					id={resolvedId}
					name={name}
					type={inputType}
					value={value}
					onChange={onChange}
					placeholder={placeholder}
					disabled={disabled || loading}
					aria-invalid={invalid ? 'true' : undefined}
					aria-describedby={[helperId, showError ? errorId : undefined]
						.filter(Boolean)
						.join(' ') || undefined}
					className={[
						baseClasses,
						sizeClasses[size],
						variantClasses[variant],
						invalidClasses,
						passwordToggle || clearable || loading ? 'pr-10' : '',
					].join(' ')}
				/>
				{passwordToggle && (
					<button
						type="button"
						aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
						onClick={() => setIsPasswordVisible((v) => !v)}
						className="absolute inset-y-0 right-2 my-auto h-8 w-8 rounded-md text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
						disabled={disabled || loading}
					>
						{isPasswordVisible ? (
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
								<path d="M1.53 12.5C2.96 9.16 6.18 6.75 10 6.75c3.82 0 7.04 2.41 8.47 5.75-1.43 3.34-4.65 5.75-8.47 5.75-3.82 0-7.04-2.41-8.47-5.75Z" />
								<circle cx="10" cy="12.5" r="3" />
							</svg>
						) : (
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
								<path d="M3.28 2.22 1.86 3.64l2.22 2.22C2.62 7.15 1.62 8.68 1 10.25c1.43 3.34 4.65 5.75 8.47 5.75 1.12 0 2.18-.18 3.16-.52l2.53 2.53 1.41-1.41L3.28 2.22ZM10 8.75c.71 0 1.37.23 1.9.62l-1.53 1.53c-.19.19-.29.44-.29.7 0 .26.1.51.29.7.19.19.44.29.7.29.26 0 .51-.1.7-.29l1.53-1.53c.39.53.62 1.19.62 1.9 0 1.66-1.34 3-3 3-1.66 0-3-1.34-3-3 0-1.66 1.34-3 3-3Z" />
							</svg>
						)}
					</button>
				)}
				{clearable && value && value.length > 0 && (
					<button
						type="button"
						aria-label="Clear input"
						onClick={() => {
							if (disabled || loading) return;
							if (onChange) {
								onChange({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
							}
						}}
						className="absolute inset-y-0 right-2 my-auto h-8 w-8 rounded-md text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
						disabled={disabled || loading}
					>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
							<path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
						</svg>
					</button>
				)}
				{loading && (
					<div className="pointer-events-none absolute inset-y-0 right-2 my-auto h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-transparent dark:border-gray-600" aria-hidden="true" />
				)}
			</div>
			{helperText && !showError && (
				<p id={helperId} className="mt-1 text-xs text-gray-500 dark:text-gray-400">
					{helperText}
				</p>
			)}
			{showError && (
				<p id={errorId} className="mt-1 text-xs text-red-600">
					{errorMessage}
				</p>
			)}
		</div>
	);
};

export default InputField;


