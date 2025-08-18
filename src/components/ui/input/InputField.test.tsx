import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { InputField } from './InputField';

describe('InputField', () => {
	it('renders label and accepts input', () => {
		render(<InputField label="Email" placeholder="Enter" />);
		const input = screen.getByPlaceholderText('Enter') as HTMLInputElement;
		expect(screen.getByText('Email')).toBeInTheDocument();
		expect(input).toBeInTheDocument();
		fireEvent.change(input, { target: { value: 'a' } });
		expect(input.value).toBe('a');
	});

	it('shows error when invalid', () => {
		render(<InputField label="Email" invalid errorMessage="Required" />);
		expect(screen.getByText('Required')).toBeInTheDocument();
	});
});


