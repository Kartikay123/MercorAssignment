import {
  HomeIcon,
  MessagesIcon,
  TasksIcon,
  MembersIcon,
  SettingsIcon,
  ChevronLeftIcon,
  PlusSquareIcon,
  MoreIcon,
  BulbIcon,
} from './Icons'
import './Sidebar.css'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'messages', label: 'Messages', Icon: MessagesIcon },
  { id: 'tasks', label: 'Tasks', Icon: TasksIcon },
  { id: 'members', label: 'Members', Icon: MembersIcon },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon },
]

const projects = [
  { id: 'mobile-app', label: 'Mobile App', dot: '#7AC555', active: true },
  { id: 'website-redesign', label: 'Website Redesign', dot: '#FFA500' },
  { id: 'design-system', label: 'Design System', dot: '#E4CCFD' },
  { id: 'wireframes', label: 'Wireframes', dot: '#76A5EA' },
]

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__top">
          <div className="sidebar__brand">
            <div className="brand-mark" aria-hidden="true">
              <span className="brand-mark__dot brand-mark__dot--1" />
              <span className="brand-mark__dot brand-mark__dot--2" />
              <span className="brand-mark__dot brand-mark__dot--3" />
            </div>
            <span className="brand-name">Project M.</span>
          </div>
          <button
            className="sidebar__collapse"
            aria-label="Collapse sidebar"
            onClick={onClose}
            type="button"
          >
            <ChevronLeftIcon />
          </button>
        </div>

        <nav className="sidebar__nav" aria-label="Primary">
          <ul>
            {navItems.map(({ id, label, Icon }) => (
              <li key={id}>
                <button className="nav-item" type="button">
                  <Icon className="nav-item__icon" />
                  <span>{label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar__divider" />

        <div className="sidebar__projects">
          <div className="projects-header">
            <span>MY PROJECTS</span>
            <button className="projects-header__add" type="button" aria-label="Add project">
              <PlusSquareIcon />
            </button>
          </div>
          <ul>
            {projects.map((p) => (
              <li key={p.id}>
                <button
                  className={`project-item ${p.active ? 'project-item--active' : ''}`}
                  type="button"
                >
                  <span className="project-item__dot" style={{ background: p.dot }} />
                  <span className="project-item__label">{p.label}</span>
                  {p.active && (
                    <span className="project-item__more" aria-hidden="true">
                      <MoreIcon />
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="thoughts-card">
          <div className="thoughts-card__bulb" aria-hidden="true">
            <BulbIcon />
          </div>
          <div className="thoughts-card__title">Thoughts Time</div>
          <p className="thoughts-card__body">
            We don't have any notice for you, till then you can share your thoughts with your peers.
          </p>
          <button className="thoughts-card__cta" type="button">
            Write a message
          </button>
        </div>
      </aside>
    </>
  )
}
