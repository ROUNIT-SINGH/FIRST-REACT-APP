import type { Meta, StoryObj } from '@storybook/react-webpack5';
import React from 'react';
import { InputField, type InputFieldProps } from '../components/ui/input/InputField';

const meta: Meta<typeof InputField> = {
	title: 'UI/InputField',
	component: InputField,
	args: {
		label: 'Email',
		placeholder: 'Enter your email',
		variant: 'outlined',
		size: 'md',
	},
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Basic: Story = {
	render: (args: InputFieldProps) => {
		const [value, setValue] = React.useState('');
		return <InputField {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
	},
};

export const Variants: Story = {
	args: { placeholder: 'Type here' },
	render: (args: InputFieldProps) => (
		<div className="space-y-4">
			<InputField {...args} label="Outlined" variant="outlined" />
			<InputField {...args} label="Filled" variant="filled" />
			<InputField {...args} label="Ghost" variant="ghost" />
		</div>
	),
};

export const Sizes: Story = {
	args: { placeholder: 'Type here' },
	render: (args: InputFieldProps) => (
		<div className="space-y-4">
			<InputField {...args} label="Small" size="sm" />
			<InputField {...args} label="Medium" size="md" />
			<InputField {...args} label="Large" size="lg" />
		</div>
	),
};

export const States: Story = {
	args: { placeholder: 'Type here' },
	render: (args: InputFieldProps) => (
		<div className="space-y-4">
			<InputField {...args} label="Disabled" disabled />
			<InputField {...args} label="Invalid" invalid errorMessage="This field is required" />
			<InputField {...args} label="Loading" loading />
		</div>
	),
};

export const WithExtras: Story = {
	args: { placeholder: 'Password' },
	render: (args: InputFieldProps) => (
		<div className="space-y-4">
			<InputField {...args} label="Clearable" clearable />
			<InputField {...args} label="Password" passwordToggle type="password" />
		</div>
	),
};


