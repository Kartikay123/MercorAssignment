import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { BoardHeader } from './components/BoardHeader'
import { Board } from './components/Board'
import { initialColumns } from './data/initialData'
import type { Column as ColumnType } from './data/types'
import './App.css'

function App() {
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="app-main">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <BoardHeader />
        <Board columns={columns} setColumns={setColumns} />
      </main>
    </div>
  )
}

export default App
