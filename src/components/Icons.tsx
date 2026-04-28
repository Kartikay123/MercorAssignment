import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

export const HomeIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="2.5" y="2.5" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <rect x="11.5" y="2.5" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <rect x="2.5" y="11.5" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <rect x="11.5" y="11.5" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

export const MessagesIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M3.33 6.5c0-1.4 0-2.1.27-2.64a2.5 2.5 0 0 1 1.09-1.09c.54-.27 1.24-.27 2.64-.27h5.34c1.4 0 2.1 0 2.64.27a2.5 2.5 0 0 1 1.09 1.09c.27.54.27 1.24.27 2.64v3c0 1.4 0 2.1-.27 2.64a2.5 2.5 0 0 1-1.09 1.09c-.54.27-1.24.27-2.64.27H10l-3.33 3v-3c-1.4 0-2.1 0-2.64-.27a2.5 2.5 0 0 1-1.09-1.09c-.27-.54-.27-1.24-.27-2.64v-3Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
)

export const TasksIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="4.5" y="3.5" width="11" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7.5 7.5h5M7.5 10.5h5M7.5 13.5h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M8 2.5h4a1 1 0 0 1 1 1V5H7V3.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

export const MembersIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="7.5" cy="7" r="2.75" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M2.5 16c0-2.21 2.24-4 5-4s5 1.79 5 4"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M13 4.5a2.5 2.5 0 0 1 0 5M14.5 12.5c1.8.4 3 1.6 3 3"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
)

export const SettingsIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="m17 12.18-1.12-.63a6.18 6.18 0 0 0 0-3.1L17 7.82a1 1 0 0 0 .37-1.37l-1-1.73a1 1 0 0 0-1.36-.37l-1.13.65a6.16 6.16 0 0 0-2.69-1.55V2.13A1 1 0 0 0 10.18 1h-2a1 1 0 0 0-1 1.13v1.32a6.16 6.16 0 0 0-2.69 1.55l-1.13-.65a1 1 0 0 0-1.36.37l-1 1.73a1 1 0 0 0 .37 1.37l1.12.63a6.18 6.18 0 0 0 0 3.1L1.36 12.18a1 1 0 0 0-.37 1.37l1 1.73a1 1 0 0 0 1.36.37l1.13-.65a6.16 6.16 0 0 0 2.69 1.55v1.32a1 1 0 0 0 1 1.13h2a1 1 0 0 0 1-1.13v-1.32a6.16 6.16 0 0 0 2.69-1.55l1.13.65a1 1 0 0 0 1.36-.37l1-1.73a1 1 0 0 0-.35-1.37Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
      transform="translate(0.81 -0.18)"
    />
    <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

export const SearchIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
    <path d="m17 17-3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const CalendarIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="2.5" y="4" width="15" height="13.5" rx="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M2.5 8h15" stroke="currentColor" strokeWidth="1.4" />
    <path d="M6.5 2.5v3M13.5 2.5v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const ChatIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M3 9c0-3.31 3.13-6 7-6s7 2.69 7 6-3.13 6-7 6c-.85 0-1.66-.13-2.4-.37L3.5 16l1.18-2.74A5.4 5.4 0 0 1 3 9Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
)

export const BellIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M10 2.5c-2.76 0-5 2.24-5 5v2.79l-1.3 1.96A1 1 0 0 0 4.53 13.75h10.94a1 1 0 0 0 .83-1.5L15 10.29V7.5c0-2.76-2.24-5-5-5Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M8 16a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const ChevronDownIcon = (props: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ChevronLeftIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="m11 6-4 4 4 4M13 6l-4 4 4 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const PencilIcon = (props: IconProps) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M9.5 2 12 4.5 5.25 11.25l-3 .75.75-3L9.5 2Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  </svg>
)

export const LinkIcon = (props: IconProps) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M5.7 8.3a2.5 2.5 0 0 0 3.54 0l2.12-2.12a2.5 2.5 0 1 0-3.54-3.54L7 3.5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.3 5.7a2.5 2.5 0 0 0-3.54 0L2.64 7.82a2.5 2.5 0 1 0 3.54 3.54L7 10.5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const FilterIcon = (props: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M2.5 3.5h11l-4 5v4l-3 1.5v-5.5l-4-5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  </svg>
)

export const TodayIcon = (props: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="M2.5 6.5h11" stroke="currentColor" strokeWidth="1.3" />
    <path d="M5.5 2v3M10.5 2v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)

export const ShareIcon = (props: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="3.75" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="11.5" cy="4.5" r="1.5" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="11.5" cy="11.5" r="1.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="m5.1 7.3 4.8-2.4M5.1 8.7l4.8 2.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)

export const PlusIcon = (props: IconProps) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M7 2.5v9M2.5 7h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const MoreIcon = (props: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="3.5" cy="8" r="1.2" fill="currentColor" />
    <circle cx="8" cy="8" r="1.2" fill="currentColor" />
    <circle cx="12.5" cy="8" r="1.2" fill="currentColor" />
  </svg>
)

export const CommentIcon = (props: IconProps) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M2 6.5C2 4.6 3.7 3 5.7 3h2.6C10.3 3 12 4.6 12 6.5S10.3 10 8.3 10h-.4l-2.5 2v-2H5.7C3.7 10 2 8.4 2 6.5Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
)

export const FileIcon = (props: IconProps) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M3.5 2h5l3 3v6.5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M8.5 2v3h3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
)

export const KanbanIcon = (props: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="2.5" y="2.5" width="4" height="11" rx="1" stroke="currentColor" strokeWidth="1.3" />
    <rect x="9.5" y="2.5" width="4" height="7" rx="1" stroke="currentColor" strokeWidth="1.3" />
  </svg>
)

export const GridIcon = (props: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="4" cy="4" r="1.4" fill="currentColor" />
    <circle cx="8" cy="4" r="1.4" fill="currentColor" />
    <circle cx="12" cy="4" r="1.4" fill="currentColor" />
    <circle cx="4" cy="8" r="1.4" fill="currentColor" />
    <circle cx="8" cy="8" r="1.4" fill="currentColor" />
    <circle cx="12" cy="8" r="1.4" fill="currentColor" />
    <circle cx="4" cy="12" r="1.4" fill="currentColor" />
    <circle cx="8" cy="12" r="1.4" fill="currentColor" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" />
  </svg>
)

export const PlusSquareIcon = (props: IconProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="3" y="3" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.4" />
    <path d="M10 6.5v7M6.5 10h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const BulbIcon = (props: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M11 3a6 6 0 0 0-3.6 10.8c.4.3.6.7.6 1.2v.5h6v-.5c0-.5.2-.9.6-1.2A6 6 0 0 0 11 3Z"
      fill="#FFD66B"
      stroke="#F5B82E"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M8.5 17h5M9 19h4" stroke="#5B4226" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const HamburgerIcon = (props: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M4 6h14M4 11h14M4 16h14"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
)
