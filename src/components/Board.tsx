import { useMemo, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCorners,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import type { Column as ColumnType, TaskCard as TaskCardType } from '../data/types'
import { Column } from './Column'
import { TaskCard } from './TaskCard'
import './Board.css'

interface Props {
  columns: ColumnType[]
  setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>
}

export function Board({ columns, setColumns }: Props) {
  const [activeTask, setActiveTask] = useState<TaskCardType | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 6 } }),
  )

  const allTasks = useMemo(() => columns.flatMap((c) => c.tasks), [columns])

  function findColumnIdByTask(taskId: string): string | undefined {
    return columns.find((c) => c.tasks.some((t) => t.id === taskId))?.id
  }

  function handleDragStart(event: DragStartEvent) {
    const id = String(event.active.id)
    const task = allTasks.find((t) => t.id === id) || null
    setActiveTask(task)
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event
    if (!over) return

    const activeId = String(active.id)
    const overId = String(over.id)
    if (activeId === overId) return

    setColumns((prev) => {
      const fromColId = prev.find((c) => c.tasks.some((t) => t.id === activeId))?.id
      const overIsColumn = prev.some((c) => c.id === overId)
      const toColId = overIsColumn
        ? overId
        : prev.find((c) => c.tasks.some((t) => t.id === overId))?.id

      if (!fromColId || !toColId || fromColId === toColId) return prev

      const fromCol = prev.find((c) => c.id === fromColId)!
      const toCol = prev.find((c) => c.id === toColId)!
      const movingTask = fromCol.tasks.find((t) => t.id === activeId)
      if (!movingTask) return prev

      const newFromTasks = fromCol.tasks.filter((t) => t.id !== activeId)
      let insertAt = toCol.tasks.length
      if (!overIsColumn) {
        insertAt = toCol.tasks.findIndex((t) => t.id === overId)
        if (insertAt < 0) insertAt = toCol.tasks.length
      }
      const newToTasks = [
        ...toCol.tasks.slice(0, insertAt),
        movingTask,
        ...toCol.tasks.slice(insertAt),
      ]

      return prev.map((c) => {
        if (c.id === fromColId) return { ...c, tasks: newFromTasks }
        if (c.id === toColId) return { ...c, tasks: newToTasks }
        return c
      })
    })
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    setActiveTask(null)
    if (!over) return

    const activeId = String(active.id)
    const overId = String(over.id)
    if (activeId === overId) return

    const fromColId = findColumnIdByTask(activeId)
    if (!fromColId) return

    const overIsColumn = columns.some((c) => c.id === overId)
    if (overIsColumn) return

    const toColId = findColumnIdByTask(overId)
    if (!toColId || fromColId !== toColId) return

    setColumns((prev) =>
      prev.map((c) => {
        if (c.id !== fromColId) return c
        const oldIdx = c.tasks.findIndex((t) => t.id === activeId)
        const newIdx = c.tasks.findIndex((t) => t.id === overId)
        if (oldIdx < 0 || newIdx < 0) return c
        return { ...c, tasks: arrayMove(c.tasks, oldIdx, newIdx) }
      }),
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveTask(null)}
    >
      <div className="board">
        {columns.map((col) => (
          <Column key={col.id} column={col} />
        ))}
      </div>
      <DragOverlay dropAnimation={null}>
        {activeTask ? <TaskCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  )
}
