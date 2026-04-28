import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { TaskCard as TaskCardType } from '../data/types'
import { CommentIcon, FileIcon, MoreIcon } from './Icons'
import './TaskCard.css'

interface Props {
  task: TaskCardType
  isOverlay?: boolean
}

const priorityLabel = {
  low: 'Low',
  high: 'High',
  completed: 'Completed',
} as const

export function TaskCard({ task, isOverlay = false }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: { type: 'task', task },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  }

  return (
    <article
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`task-card ${isOverlay ? 'task-card--overlay' : ''}`}
    >
      <div className="task-card__row">
        <span className={`tag tag--${task.priority}`}>{priorityLabel[task.priority]}</span>
        <button
          className="task-card__more"
          type="button"
          aria-label="Task actions"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <MoreIcon />
        </button>
      </div>

      <h3 className="task-card__title">{task.title}</h3>

      {task.description && (
        <p className="task-card__desc">{task.description}</p>
      )}

      {task.images && task.imageLayout === 'single' && (
        <div className="task-card__media task-card__media--single">
          <img src={task.images[0]} alt="" loading="lazy" />
        </div>
      )}

      {task.images && task.imageLayout === 'duo' && (
        <div className="task-card__media task-card__media--duo">
          {task.images.map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" />
          ))}
        </div>
      )}

      <div className="task-card__footer">
        <div className="task-card__members">
          {task.members.map((src, i) => (
            <img key={i} src={src} alt="" className="task-card__avatar" />
          ))}
        </div>
        <div className="task-card__meta">
          <span className="task-card__meta-item">
            <CommentIcon />
            <span>{task.comments} comments</span>
          </span>
          <span className="task-card__meta-item">
            <FileIcon />
            <span>{task.files} files</span>
          </span>
        </div>
      </div>
    </article>
  )
}
