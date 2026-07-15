import { Outlet } from 'react-router-dom'

// Navigation between Products / Orders / Customers now lives in the sidebar's
// expandable "E-Commerce" submenu, so this layout is just a pass-through —
// kept as its own layout in case section-wide chrome (breadcrumbs, banners)
// is needed here later.
export default function EcommerceLayout() {
  return <Outlet />
}
