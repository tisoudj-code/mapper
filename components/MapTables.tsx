'use client'

import { useState } from 'react'
import TableMapping from './TableMapping'

export interface TableMap {
  id: string
  sourceTable: string
  destinationTable: string
  syncDirection: 'left' | 'both' | 'right'
}

const availableTables = ['Companies', 'Contacts', 'Deals', 'Products', 'Tickets', 'Line Items']

export default function MapTables() {
  const [tableMappings, setTableMappings] = useState<TableMap[]>([
    {
      id: '1',
      sourceTable: 'Companies',
      destinationTable: 'Companies',
      syncDirection: 'both',
    },
    {
      id: '2',
      sourceTable: 'Contacts',
      destinationTable: 'Contacts',
      syncDirection: 'both',
    },
    {
      id: '3',
      sourceTable: 'Deals',
      destinationTable: 'Deals',
      syncDirection: 'both',
    },
  ])

  const addTableMapping = () => {
    const newMapping: TableMap = {
      id: Date.now().toString(),
      sourceTable: '',
      destinationTable: '',
      syncDirection: 'both',
    }
    setTableMappings([...tableMappings, newMapping])
  }

  const removeTableMapping = (id: string) => {
    setTableMappings(tableMappings.filter((mapping) => mapping.id !== id))
  }

  const updateTableMapping = (id: string, updates: Partial<TableMap>) => {
    setTableMappings(
      tableMappings.map((mapping) =>
        mapping.id === id ? { ...mapping, ...updates } : mapping
      )
    )
  }

  const automapByName = () => {
    setTableMappings(
      tableMappings.map((mapping) => {
        if (mapping.sourceTable && availableTables.includes(mapping.sourceTable)) {
          return {
            ...mapping,
            destinationTable: mapping.sourceTable,
          }
        }
        return mapping
      })
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Map Tables</h1>
        <p className="text-gray-600">Choose the tables you want to keep in sync</p>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Source System */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-800">Sol-list</h2>
          </div>
        </div>

        {/* Destination System */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">9x</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-800">Is-list</h2>
            <button className="ml-auto p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Table Mappings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        {tableMappings.map((mapping) => (
          <TableMapping
            key={mapping.id}
            mapping={mapping}
            availableTables={availableTables}
            onUpdate={(updates) => updateTableMapping(mapping.id, updates)}
            onRemove={() => removeTableMapping(mapping.id)}
          />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={addTableMapping}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add a table</span>
        </button>
        <button
          onClick={automapByName}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          <span>Automap by name</span>
        </button>
      </div>
    </div>
  )
}

