"use client";
import React from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import { Dropdown, DropdownItem } from './Dropdown';
import { Badge } from './Badge';
import { cn } from '../../lib/utils';
interface SelectOption {
  label: string;
  value: string;
}
interface SelectProps {
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  className?: string;
}
export function Select({
  label,
  placeholder = 'Select...',
  options,
  selected,
  onChange,
  className
}: SelectProps) {
  const handleSelect = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((item) => item !== value));
    } else {
      onChange([...selected, value]);
    }
  };
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange([]);
  };
  return (
    <div className={cn('w-full', className)}>
      {label &&
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      }
      <Dropdown
        width="100%"
        align="left"
        trigger={
        <div className="flex items-center justify-between w-full h-10 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm hover:border-gray-300 transition-colors">
            <div className="flex items-center gap-2 overflow-hidden">
              {selected.length === 0 ?
            <span className="text-gray-400">{placeholder}</span> :

            <div className="flex items-center gap-1">
                  <Badge variant="secondary" className="px-1.5 py-0 h-5">
                    {selected.length} selected
                  </Badge>
                  {selected.length === 1 &&
              <span className="text-gray-900 truncate ml-1">
                      {options.find((o) => o.value === selected[0])?.label}
                    </span>
              }
                </div>
            }
            </div>
            <div className="flex items-center gap-1">
              {selected.length > 0 &&
            <div
              role="button"
              onClick={handleClear}
              className="p-0.5 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">

                  <X className="h-3 w-3" />
                </div>
            }
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </div>
          </div>
        }>

        <div className="max-h-60 overflow-y-auto p-1">
          {options.map((option) => {
            const isSelected = selected.includes(option.value);
            return (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className={cn(
                  'flex w-full items-center justify-between px-3 py-2 text-sm rounded-md transition-colors',
                  isSelected ?
                  'bg-indigo-50 text-indigo-700' :
                  'text-gray-700 hover:bg-gray-50'
                )}>

                <span>{option.label}</span>
                {isSelected && <Check className="h-4 w-4 text-indigo-600" />}
              </button>);

          })}
        </div>
      </Dropdown>
    </div>);

}