import {
  PencilIcon,
  LinkIcon,
  PlusIcon,
  FilterIcon,
  TodayIcon,
  ChevronDownIcon,
  ShareIcon,
  KanbanIcon,
  GridIcon,
} from './Icons'
import { avatars } from '../data/initialData'
import './BoardHeader.css'

const teamAvatars = [avatars.a4, avatars.a3, avatars.a1, avatars.a2]

export function BoardHeader() {
  return (
    <div className="board-header">
      <div className="board-header__top">
        <div className="board-header__title-row">
          <h1 className="board-title">Mobile App</h1>
          <button className="title-icon-btn" type="button" aria-label="Edit project name">
            <PencilIcon />
          </button>
          <button className="title-icon-btn title-icon-btn--link" type="button" aria-label="Copy link">
            <LinkIcon />
          </button>
        </div>

        <div className="board-header__people">
          <button className="invite-btn" type="button">
            <span className="invite-btn__plus">
              <PlusIcon />
            </span>
            Invite
          </button>
          <div className="avatar-stack">
            {teamAvatars.map((src, i) => (
              <img key={i} src={src} alt="" className="avatar-stack__avatar" />
            ))}
            <span className="avatar-stack__more">+2</span>
          </div>
        </div>
      </div>

      <div className="board-header__toolbar">
        <div className="board-header__filters">
          <button className="filter-btn" type="button">
            <FilterIcon />
            <span>Filter</span>
            <ChevronDownIcon />
          </button>
          <button className="filter-btn" type="button">
            <TodayIcon />
            <span>Today</span>
            <ChevronDownIcon />
          </button>
        </div>

        <div className="board-header__view">
          <button className="share-btn" type="button">
            <ShareIcon />
            <span>Share</span>
          </button>
          <div className="view-toggle">
            <button className="view-toggle__btn view-toggle__btn--active" type="button" aria-label="Kanban view">
              <KanbanIcon />
            </button>
            <button className="view-toggle__btn" type="button" aria-label="Grid view">
              <GridIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
