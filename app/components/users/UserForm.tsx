"use client";

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
interface UserFormProps {
  initialData?: any;
  onCancel: () => void;
  onSave: (data: any) => void;
}
export function UserForm({ initialData, onCancel, onSave }: UserFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    email: initialData?.email || '',
    role: initialData?.role || 'User',
    status: initialData?.status || 'Active',
    department: initialData?.department || 'Engineering'
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    onSave(formData);
    setIsLoading(false);
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <Input
          label="Full Name"
          value={formData.name}
          onChange={(e) =>
          setFormData({
            ...formData,
            name: e.target.value
          })
          }
          placeholder="e.g. Jane Doe"
          required />


        <Input
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={(e) =>
          setFormData({
            ...formData,
            email: e.target.value
          })
          }
          placeholder="jane@company.com"
          required />


        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">
            Role
          </label>
          <select
            value={formData.role}
            onChange={(e) =>
            setFormData({
              ...formData,
              role: e.target.value
            })
            }
            className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">

            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
            <option value="User">User</option>
            <option value="Viewer">Viewer</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">
            Department
          </label>
          <select
            value={formData.department}
            onChange={(e) =>
            setFormData({
              ...formData,
              department: e.target.value
            })
            }
            className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">

            <option value="Engineering">Engineering</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="Design">Design</option>
            <option value="Product">Product</option>
          </select>
        </div>

        <div className="space-y-3 pt-2">
          <label className="block text-sm font-medium text-gray-700">
            Status
          </label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="Active"
                checked={formData.status === 'Active'}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value
                })
                }
                className="text-indigo-600 focus:ring-indigo-500" />

              <span className="text-sm text-gray-700">Active</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="Inactive"
                checked={formData.status === 'Inactive'}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value
                })
                }
                className="text-indigo-600 focus:ring-indigo-500" />

              <span className="text-sm text-gray-700">Inactive</span>
            </label>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          className="flex-1">

          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading} className="flex-1">
          Save Changes
        </Button>
      </div>
    </form>);

}