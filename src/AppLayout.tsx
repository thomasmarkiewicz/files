import { NavLink, Outlet } from 'react-router-dom';

export const AppLayout = () => {
  return (
    <div className="app-layout">
      <nav className="sidebar">
        <ul>
          <li>
            <NavLink
              to="/files"
              className={({ isActive }) => (isActive ? 'active' : '')}
              onMouseOver={() => import('./routes/files')}
            >
              Files
            </NavLink>
          </li>
        </ul>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};
