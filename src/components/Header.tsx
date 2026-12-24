import { sections, type SectionId } from "../data/sections";
import { useMobileHeader } from "../hooks/useMobileHeader";

type HeaderProps = { activeSection?: SectionId };

export const Header = ({ activeSection }: HeaderProps) => {
  const { isMenuOpen, isHidden } = useMobileHeader();

  return (
    <header style={{ top: isHidden ? -100 : 0 }}>
      <div className="header__container">
        <a href="#">
          <div className="logo">LW</div>
        </a>
        <div className="nav">
          <ul className="nav__list">
            {sections.map(({ id, label }) => (
              <li key={id} className="nav__link">
                <a
                  className={id === activeSection ? "active" : undefined}
                  href={`#${id}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="menu">
          <button
            className="menu__toggle"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            <i className={`fas fa-bars ${isMenuOpen ? "active" : ""}`} />
          </button>
          <ul
            className="menu__dropdown"
            style={{ display: isMenuOpen ? "block" : "none" }}
          >
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};
