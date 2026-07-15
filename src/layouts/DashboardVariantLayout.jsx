import { Outlet, NavLink } from 'react-router-dom'
import { dashboardVariants } from '../data/mockData'

export default function DashboardVariantLayout() {
  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {dashboardVariants.map((v) => (
          <NavLink
            key={v.id}
            to={v.path}
            end
            className={({ isActive }) =>
              `rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isActive ? 'bg-brand-600 text-white shadow-sm' : 'bg-card text-ink-500 hover:text-ink-900'
              }`
            }
          >
            {v.label}
          </NavLink>
        ))}
      </div>
      <Outlet />
    </div>
  )
}
