import {
  SearchIcon,
  CalendarIcon,
  ChatIcon,
  BellIcon,
  ChevronDownIcon,
  HamburgerIcon,
} from "./Icons";
import { avatars } from "../data/initialData";
import "./Header.css";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="app-header">
      <button
        className="app-header__menu"
        type="button"
        aria-label="Open menu"
        onClick={onMenuClick}
      >
        <HamburgerIcon />
      </button>

      <div className="app-header__search">
        <label className="search-field">
          <SearchIcon className="search-field__icon" />
          <input
            type="text"
            placeholder="Search for anything..."
            className="search-field__input"
          />
        </label>
      </div>

      <div className="app-header__actions">
        <button className="icon-btn" type="button" aria-label="Calendar">
          <CalendarIcon />
        </button>
        <button className="icon-btn" type="button" aria-label="Messages">
          <ChatIcon />
        </button>
        <button
          className="icon-btn icon-btn--notify"
          type="button"
          aria-label="Notifications"
        >
          <BellIcon />
          <span className="notify-dot" />
        </button>

        <div className="user-block">
          <div className="user-block__text">
            <div className="user-block__name">Kartikay Gupta</div>
            <div className="user-block__sub">U.P, India</div>
          </div>
          <img
            className="user-block__avatar"
            src={avatars.user}
            alt="Anima Agrawal avatar"
          />
          <ChevronDownIcon className="user-block__chevron" />
        </div>
      </div>
    </header>
  );
}
