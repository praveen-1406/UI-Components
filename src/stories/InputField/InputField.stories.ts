import type { Meta, StoryObj } from '@storybook/react';
import InputField from './InputField';


const meta: Meta<typeof InputField> = {
  title: "InputField",
  component: InputField,
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'outlined', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  }
}

export default meta;

type Story = StoryObj<typeof InputField>;


export const Default: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'you@example.com',
    helperText: 'Enter your primary email.',
  },
};

export const Invalid: Story = {
  args: {
    ...Default.args,
    invalid: true,
    errorMessage: 'This email format is incorrect.',
    value: 'invalid-email@',
  },
};

