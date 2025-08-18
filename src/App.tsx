import React from 'react';
import './App.css';
import React from 'react';
import { InputField } from './components/ui/input';
import { DataTable } from './components/ui/data-table';

function App() {
  const [email, setEmail] = React.useState('');
  return (
    <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900">
      <div className="mx-auto max-w-3xl space-y-8">
        <section className="rounded-xl bg-white p-6 shadow dark:bg-gray-800">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">InputField Demo</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <InputField
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              helperText="We'll never share your email."
            />
            <InputField label="Password" placeholder="Enter password" passwordToggle type="password" />
            <InputField label="Invalid" invalid errorMessage="This field is required" />
            <InputField label="Loading" loading />
          </div>
        </section>

        <section className="rounded-xl bg-white p-6 shadow dark:bg-gray-800">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">DataTable Demo</h2>
          <DataTable
            columns={[
              { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
              { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
              { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
            ]}
            data={[
              { id: 2, name: 'Jane', email: 'jane@example.com' },
              { id: 1, name: 'John', email: 'john@example.com' },
              { id: 3, name: 'Alice', email: 'alice@example.com' },
            ]}
            selectable
          />
        </section>
      </div>
    </div>
  );
}

export default App;
