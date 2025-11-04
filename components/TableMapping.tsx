'use client'

import { useState } from 'react'
import { ChevronDownIcon, XMarkIcon } from '@heroicons/react/24/outline'
import type { TableMap } from './MapTables'

interface TableMappingProps {
  mapping: TableMap
  availableTables: string[]
  onUpdate: (updates: Partial<TableMap>) => void
  onRemove: () => void
}

export default function TableMapping({
  mapping,
  availableTables,
  onUpdate,
  onRemove,
}: TableMappingProps) {
  const [isSourceOpen, setIsSourceOpen] = useState(false)
  const [isDestinationOpen, setIsDestinationOpen] = useState(false)

  return (
    <div className="p-6 border-b border-gray-200 last:border-b-0">
      <div className="flex items-center gap-4">
        {/* Source Table Dropdown */}
        <div className="flex-1 relative">
          <button
            onClick={() => setIsSourceOpen(!isSourceOpen)}
            className="w-full flex items-center justify-between px-4 py-2 border border-gray-300 rounded-lg bg-white hover:border-gray-400 transition-colors"
          >
            <span className={mapping.sourceTable ? 'text-gray-900' : 'text-gray-400'}>
              {mapping.sourceTable || 'Select table'}
            </span>
            <ChevronDownIcon className="w-5 h-5 text-gray-400" />
          </button>
          {isSourceOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsSourceOpen(false)}
              />
              <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                {availableTables.map((table) => (
                  <button
                    key={table}
                    onClick={() => {
                      onUpdate({ sourceTable: table })
                      setIsSourceOpen(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors"
                  >
                    {table}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Sync Direction Button */}
        <div className="flex gap-1">
          <button
            onClick={() => onUpdate({ syncDirection: 'both' })}
            className="w-8 h-8 flex items-center justify-center rounded border bg-blue-600 text-white border-blue-600 transition-colors"
            title="Both"
          >
            <span className="text-sm font-semibold">↔</span>
          </button>
        </div>

        {/* Destination Table Dropdown */}
        <div className="flex-1 relative">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDestinationOpen(!isDestinationOpen)}
              className="flex-1 flex items-center justify-between px-4 py-2 border border-gray-300 rounded-lg bg-white hover:border-gray-400 transition-colors"
            >
              <span className={mapping.destinationTable ? 'text-gray-900' : 'text-gray-400'}>
                {mapping.destinationTable || 'Select table'}
              </span>
              <ChevronDownIcon className="w-5 h-5 text-gray-400" />
            </button>
            <button
              onClick={onRemove}
              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
          {isDestinationOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsDestinationOpen(false)}
              />
              <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                {availableTables.map((table) => (
                  <button
                    key={table}
                    onClick={() => {
                      onUpdate({ destinationTable: table })
                      setIsDestinationOpen(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors"
                  >
                    {table}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

