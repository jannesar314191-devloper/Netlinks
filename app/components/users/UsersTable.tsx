"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpDown,
  Search,
  Filter,
  Download,
  Trash2,
  Edit2,
  ArrowUp,
  ArrowDown } from
'lucide-react';
import { toast } from 'sonner';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Drawer } from '../ui/Drawer';
import { UserForm } from './UserForm';
import { Pagination } from '../ui/Pagination';
import { Select } from '../ui/Select';
// Mock Data
const initialUsers = Array.from(
  {
    length: 25
  },
  (_, i) => ({
    id: i + 1,
    name: [
    'Alice Johnson',
    'Bob Smith',
    'Charlie Brown',
    'Diana Prince',
    'Evan Wright',
    'Fiona Gallagher',
    'George Martin',
    'Hannah Lee'][
    i % 8],
    email: `user${i + 1}@example.com`,
    role: ['Admin', 'Editor', 'User', 'Viewer'][i % 4],
    status: ['Active', 'Inactive'][i % 2],
    department: ['Engineering', 'Marketing', 'Sales', 'Product', 'Design'][
    i % 5],

    lastActive: `${Math.floor(Math.random() * 24)} hours ago`
  })
);
type SortField = 'name' | 'role' | 'status' | 'department';
type SortDirection = 'asc' | 'desc';
export function UsersTable() {
  const [users, setUsers] = useState(initialUsers);
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  // Sorting
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  // Filters
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [roleFilter, setRoleFilter] = useState<string[]>([]);
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  // Filter & Sort Logic
  const filteredUsers = users.
  filter((user) => {
    const matchesSearch =
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
    statusFilter.length === 0 || statusFilter.includes(user.status);
    const matchesRole =
    roleFilter.length === 0 || roleFilter.includes(user.role);
    return matchesSearch && matchesStatus && matchesRole;
  }).
  sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });
  // Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  // Selection Logic
  const toggleSelectAll = () => {
    if (selectedUsers.length === paginatedUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(paginatedUsers.map((u) => u.id));
    }
  };
  const toggleSelectUser = (id: number) => {
    if (selectedUsers.includes(id)) {
      setSelectedUsers(selectedUsers.filter((uid) => uid !== id));
    } else {
      setSelectedUsers([...selectedUsers, id]);
    }
  };
  // Actions
  const handleEdit = (user: any) => {
    setEditingUser(user);
    setIsDrawerOpen(true);
  };
  const handleDelete = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
    toast.success('User deleted successfully');
  };
  const handleBulkDelete = () => {
    setUsers(users.filter((u) => !selectedUsers.includes(u.id)));
    setSelectedUsers([]);
    toast.success(`${selectedUsers.length} users deleted`);
  };
  const handleSaveUser = (data: any) => {
    if (editingUser) {
      setUsers(
        users.map((u) =>
        u.id === editingUser.id ?
        {
          ...u,
          ...data
        } :
        u
        )
      );
      toast.success('User updated successfully');
    } else {
      // Create new user logic
      const newUser = {
        id: Math.max(...users.map((u) => u.id)) + 1,
        ...data,
        lastActive: 'Just now'
      };
      setUsers([newUser, ...users]);
      toast.success('User created successfully');
    }
    setIsDrawerOpen(false);
    setEditingUser(null);
  };
  const SortIcon = ({ field }: {field: SortField;}) => {
    if (sortField !== field)
    return <ArrowUpDown className="h-3 w-3 opacity-30" />;
    return sortDirection === 'asc' ?
    <ArrowUp className="h-3 w-3" /> :

    <ArrowDown className="h-3 w-3" />;

  };
  return (
    <>
      <Card className="col-span-4">
        <CardHeader className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <CardTitle>Team Members</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="hidden sm:flex">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  setEditingUser(null);
                  setIsDrawerOpen(true);
                }}>

                Add User
              </Button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 w-full pl-9 pr-4 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />

            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Select
                placeholder="Status"
                options={[
                {
                  label: 'Active',
                  value: 'Active'
                },
                {
                  label: 'Inactive',
                  value: 'Inactive'
                }]
                }
                selected={statusFilter}
                onChange={setStatusFilter}
                className="w-full sm:w-40" />

              <Select
                placeholder="Role"
                options={[
                {
                  label: 'Admin',
                  value: 'Admin'
                },
                {
                  label: 'Editor',
                  value: 'Editor'
                },
                {
                  label: 'User',
                  value: 'User'
                },
                {
                  label: 'Viewer',
                  value: 'Viewer'
                }]
                }
                selected={roleFilter}
                onChange={setRoleFilter}
                className="w-full sm:w-40" />

            </div>
          </div>
        </CardHeader>

        {/* Bulk Actions Toolbar */}
        {selectedUsers.length > 0 &&
        <div className="px-6 py-2 bg-indigo-50 border-y border-indigo-100 flex items-center justify-between">
            <span className="text-sm text-indigo-700 font-medium">
              {selectedUsers.length} users selected
            </span>
            <div className="flex items-center gap-2">
              <Button
              size="sm"
              variant="secondary"
              className="h-8 text-xs bg-white">

                Update Status
              </Button>
              <Button
              size="sm"
              variant="danger"
              className="h-8 text-xs"
              onClick={handleBulkDelete}>

                <Trash2 className="h-3 w-3 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        }

        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="p-4 w-4">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    checked={
                    selectedUsers.length === paginatedUsers.length &&
                    paginatedUsers.length > 0
                    }
                    onChange={toggleSelectAll} />

                </th>
                <th
                  className="px-6 py-3 font-medium cursor-pointer hover:text-gray-700 group"
                  onClick={() => handleSort('name')}>

                  <div className="flex items-center gap-1">
                    User
                    <SortIcon field="name" />
                  </div>
                </th>
                <th
                  className="px-6 py-3 font-medium cursor-pointer hover:text-gray-700 group"
                  onClick={() => handleSort('role')}>

                  <div className="flex items-center gap-1">
                    Role
                    <SortIcon field="role" />
                  </div>
                </th>
                <th
                  className="px-6 py-3 font-medium cursor-pointer hover:text-gray-700 group"
                  onClick={() => handleSort('status')}>

                  <div className="flex items-center gap-1">
                    Status
                    <SortIcon field="status" />
                  </div>
                </th>
                <th
                  className="px-6 py-3 font-medium cursor-pointer hover:text-gray-700 group"
                  onClick={() => handleSort('department')}>

                  <div className="flex items-center gap-1">
                    Department
                    <SortIcon field="department" />
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedUsers.length === 0 ?
              <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No users found matching your filters.
                  </td>
                </tr> :

              paginatedUsers.map((user, index) =>
              <motion.tr
                key={user.id}
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: index * 0.05
                }}
                className="bg-white hover:bg-gray-50/50 transition-colors group">

                    <td className="p-4">
                      <input
                    type="checkbox"
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    checked={selectedUsers.includes(user.id)}
                    onChange={() => toggleSelectUser(user.id)} />

                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {user.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{user.role}</td>
                    <td className="px-6 py-4">
                      <Badge
                    variant={
                    user.status === 'Active' ? 'success' : 'secondary'
                    }>

                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {user.department}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                      onClick={() => handleEdit(user)}
                      className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors">

                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                      onClick={() => handleDelete(user.id)}
                      className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">

                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
              )
              }
            </tbody>
          </table>
        </CardContent>

        <div className="p-4 border-t border-gray-100">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage} />

        </div>
      </Card>

      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={editingUser ? 'Edit User' : 'Add New User'}
        description={
        editingUser ?
        `Update details for ${editingUser.name}` :
        'Invite a new member to your team'
        }>

        <UserForm
          initialData={editingUser}
          onCancel={() => setIsDrawerOpen(false)}
          onSave={handleSaveUser} />

      </Drawer>
    </>);

}