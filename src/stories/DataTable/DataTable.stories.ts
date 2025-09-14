import type { Meta, StoryObj } from '@storybook/react';
import DataTable from './DataTable';

const sampleData = [
  { id: 1, name: 'Praveen', role: 'Engineer', status: 'Active' },
  { id: 2, name: 'Kumar', role: 'Designer', status: 'Inactive' },
  { id: 3, name: 'Prajapati', role: 'Manager', status: 'Active' },
];
const sampleColumns = [
  { key: 'name', dataIndex: 'name', title: 'Name', sortable: true },
  { key: 'role', dataIndex: 'role', title: 'Role', sortable: true },
  { key: 'status', dataIndex: 'status', title: 'Status' },
];

const meta: Meta<typeof DataTable> = {
  title: 'DataTable',
  component: DataTable,
};

export default meta;

type Story = StoryObj<typeof DataTable>;

export const Default: Story = { 
    args: { 
        columns: sampleColumns, 
        data: sampleData 
    } 
};

export const Selectable: Story = { 
    args: { 
        ...Default.args, 
        selectable: true 
    } 
};

export const Loading: Story = { 
    args: { 
        columns: sampleColumns, 
        data: [], loading: true 
    } 
};

export const Empty: Story = { 
    args: { 
        columns: sampleColumns, 
        data: [] 
    } 
};