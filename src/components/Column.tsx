import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import type { Column as ColumnType } from '../data/types'
import { TaskCard } from './TaskCard'
import { PlusIcon } from './Icons'
import './Column.css'

interface Props {
  column: ColumnType
}

export function Column({ column }: Props) {
  const { setNodeRef } = useDroppable({
    id: column.id,
    data: { type: 'column', column },
  })

  const taskIds = column.tasks.map((t) => t.id)

  return (
    <section className="column" aria-label={column.title}>
      <header className="column__header">
        <div className="column__title-row">
          <span className="column__dot" style={{ background: column.accent }} />
          <h2 className="column__title">{column.title}</h2>
          <span className="column__count">{column.tasks.length}</span>
        </div>
        {column.id === 'todo' && (
          <button className="column__add" type="button" aria-label="Add task">
            <PlusIcon />
          </button>
        )}
      </header>
      <div
        className="column__divider"
        style={{ background: column.accent }}
        aria-hidden="true"
      />
      <div ref={setNodeRef} className="column__list">
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {column.tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
        {column.tasks.length === 0 && <div className="column__empty">Drop here</div>}
      </div>
    </section>
  )
}
