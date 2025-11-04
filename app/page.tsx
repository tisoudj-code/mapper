'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import MapTables from '@/components/MapTables'

export default function Home() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <MapTables />
      </main>
    </div>
  )
}

