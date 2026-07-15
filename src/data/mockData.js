export const statCards = [
  {
    id: 'income',
    label: 'Total Income',
    value: '$8.500',
    delta: '+50.8%',
    deltaType: 'up',
    icon: 'dollar-sign',
  },
  {
    id: 'sales',
    label: 'Total Sales',
    value: '3.500K',
    delta: '-10.5%',
    deltaType: 'down',
    icon: 'bar-chart-2',
  },
  {
    id: 'clients',
    label: 'New Clients',
    value: '2.500K',
    delta: '+24.9%',
    deltaType: 'up',
    icon: 'user',
  },
]

export const statisticsBarData = [
  { day: 'Mon', income: 280, expense: 190 },
  { day: 'Tue', income: 250, expense: 150 },
  { day: 'Wed', income: 370, expense: 260 },
  { day: 'Thu', income: 280, expense: 170 },
  { day: 'Fri', income: 350, expense: 240 },
  { day: 'Sat', income: 320, expense: 220 },
  { day: 'Sun', income: 260, expense: 150 },
]

export const analyticsData = [
  { day: 'Mon', value: 700 },
  { day: 'Tue', value: 900 },
  { day: 'Wed', value: 780 },
  { day: 'Thu', value: 1450 },
  { day: 'Fri', value: 950 },
  { day: 'Sat', value: 1250 },
  { day: 'Sun', value: 1600 },
]

export const salesDonut = {
  total: '3.500',
  currentWeek: { label: 'Current Week', value: '2.500', delta: '+8.8%', deltaType: 'up' },
  lastWeek: { label: 'Last Week', value: '1.000', delta: '-5.8%', deltaType: 'down' },
  segments: [
    { name: 'Current', value: 70, color: '#5934db' },
    { name: 'Last', value: 30, color: '#22c3d6' },
  ],
}

export const statisticsHBarData = [
  { label: '25', income: 120, expense: 40 },
  { label: '24', income: 260, expense: 90 },
  { label: '23', income: 300, expense: 180 },
  { label: '22', income: 340, expense: 260 },
  { label: '21', income: 260, expense: 320 },
  { label: '20', income: 200, expense: 260 },
  { label: '19', income: 340, expense: 60 },
]

export const lastOrders = [
  {
    id: '#790841',
    name: 'Regina Cooper',
    avatar: 'https://i.pravatar.cc/80?img=47',
    amount: '$2.500',
    payment: 'Credit Card',
    date: '12.09.2019',
  },
  {
    id: '#799894',
    name: 'Robert Edwards',
    avatar: 'https://i.pravatar.cc/80?img=12',
    amount: '$1.500',
    payment: 'PayPal',
    date: '12.09.2019',
  },
  {
    id: '#790857',
    name: 'Gloria Mckinney',
    avatar: 'https://i.pravatar.cc/80?img=32',
    amount: '$5.600',
    payment: 'Credit Card',
    date: '12.09.2019',
  },
  {
    id: '#790687',
    name: 'Randall Fisher',
    avatar: 'https://i.pravatar.cc/80?img=15',
    amount: '$2.850',
    payment: 'PayPal',
    date: '12.09.2019',
  },
]

export const transactions = [
  {
    id: 1,
    name: 'Devon Williamson',
    avatar: 'https://i.pravatar.cc/80?img=51',
    time: '08:00 AM — 19 August',
    amount: '+$1.400',
    type: 'Payment',
    positive: true,
  },
  {
    id: 2,
    name: 'Debra Wilson',
    avatar: 'https://i.pravatar.cc/80?img=44',
    time: '09:45 AM — 19 August',
    amount: '-$850',
    type: 'Refund',
    positive: false,
  },
  {
    id: 3,
    name: 'Judith Black',
    avatar: 'https://i.pravatar.cc/80?img=36',
    time: '10:15 AM — 20 August',
    amount: '+$2.050',
    type: 'Payment',
    positive: true,
  },
  {
    id: 4,
    name: 'Philip Henry',
    avatar: 'https://i.pravatar.cc/80?img=13',
    time: '10:50 AM — 23 August',
    amount: '+$650',
    type: 'Payment',
    positive: true,
  },
  {
    id: 5,
    name: 'Mitchell Cooper',
    avatar: 'https://i.pravatar.cc/80?img=60',
    time: '12:45 AM — 25 August',
    amount: '+$900',
    type: 'Payment',
    positive: true,
  },
]

// ---------- Task Board ----------
export const taskColumns = [
  {
    id: 'todo',
    title: 'To Do',
    color: '#a3aec0',
    tasks: [
      { id: 't1', title: 'Create wireframes for mobile app', tag: 'Design', tagColor: '#fde68a', comments: 4, files: 2, avatars: [21, 22] },
      { id: 't2', title: 'Competitive research doc', tag: 'Research', tagColor: '#bfdbfe', comments: 2, files: 1, avatars: [23] },
    ],
  },
  {
    id: 'progress',
    title: 'In Progress',
    color: '#22c3d6',
    tasks: [
      { id: 't3', title: 'Build settings page UI', tag: 'Development', tagColor: '#e3e0ff', comments: 6, files: 3, avatars: [24, 25, 26] },
      { id: 't4', title: 'Payment gateway integration', tag: 'Development', tagColor: '#e3e0ff', comments: 3, files: 0, avatars: [27] },
      { id: 't5', title: 'Onboarding flow copywriting', tag: 'Content', tagColor: '#fbcfe8', comments: 1, files: 1, avatars: [28] },
    ],
  },
  {
    id: 'review',
    title: 'In Review',
    color: '#f6c453',
    tasks: [
      { id: 't6', title: 'Dashboard analytics chart QA', tag: 'QA', tagColor: '#fecaca', comments: 5, files: 2, avatars: [29, 30] },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    color: '#5934db',
    tasks: [
      { id: 't7', title: 'Landing page hero section', tag: 'Design', tagColor: '#fde68a', comments: 8, files: 4, avatars: [31, 32] },
      { id: 't8', title: 'Set up CI/CD pipeline', tag: 'DevOps', tagColor: '#e0e7ff', comments: 2, files: 0, avatars: [33] },
    ],
  },
]

// ---------- E-Commerce Products ----------
export const products = [
  { id: 'p1', name: 'Minimal Desk Lamp', category: 'Home & Living', price: 49.0, stock: 124, rating: 4.8, image: 'https://picsum.photos/seed/lamp/400/300' },
  { id: 'p2', name: 'Wireless Headphones', category: 'Electronics', price: 129.0, stock: 58, rating: 4.6, image: 'https://picsum.photos/seed/headphones/400/300' },
  { id: 'p3', name: 'Ceramic Pour-Over Set', category: 'Kitchen', price: 39.0, stock: 210, rating: 4.9, image: 'https://picsum.photos/seed/pourover/400/300' },
  { id: 'p4', name: 'Canvas Weekender Bag', category: 'Bags', price: 89.0, stock: 34, rating: 4.5, image: 'https://picsum.photos/seed/bag/400/300' },
  { id: 'p5', name: 'Smart Fitness Band', category: 'Electronics', price: 59.0, stock: 172, rating: 4.3, image: 'https://picsum.photos/seed/fitband/400/300' },
  { id: 'p6', name: 'Linen Throw Pillow', category: 'Home & Living', price: 24.0, stock: 300, rating: 4.7, image: 'https://picsum.photos/seed/pillow/400/300' },
  { id: 'p7', name: 'Stainless Steel Bottle', category: 'Outdoor', price: 19.0, stock: 410, rating: 4.8, image: 'https://picsum.photos/seed/bottle/400/300' },
  { id: 'p8', name: 'Leather Card Wallet', category: 'Bags', price: 34.0, stock: 96, rating: 4.4, image: 'https://picsum.photos/seed/wallet/400/300' },
]

// ---------- Calendar ----------
export const calendarEvents = {
  3: [{ title: 'Design sync', color: '#5934db' }],
  6: [{ title: 'Sprint planning', color: '#22c3d6' }],
  10: [{ title: 'Client demo', color: '#f6975c' }, { title: 'Lunch & learn', color: '#22c3d6' }],
  14: [{ title: 'Marketing review', color: '#5934db' }],
  18: [{ title: 'Team offsite', color: '#f6975c' }],
  21: [{ title: 'Product roadmap', color: '#22c3d6' }],
  25: [{ title: 'Board meeting', color: '#5934db' }],
}

// ---------- Mail ----------
export const mailFolders = [
  { id: 'inbox', label: 'Inbox', count: 12 },
  { id: 'starred', label: 'Starred', count: 3 },
  { id: 'sent', label: 'Sent', count: 0 },
  { id: 'drafts', label: 'Drafts', count: 2 },
  { id: 'spam', label: 'Spam', count: 8 },
  { id: 'trash', label: 'Trash', count: 0 },
]

export const mailMessages = [
  { id: 'm1', name: 'Devon Williamson', avatar: 'https://i.pravatar.cc/80?img=51', subject: 'Q3 marketing budget approval', preview: 'Hi team, attached is the finalized budget sheet for review before Friday...', time: '08:14 AM', unread: true },
  { id: 'm2', name: 'Debra Wilson', avatar: 'https://i.pravatar.cc/80?img=44', subject: 'Refund processed for order #799894', preview: 'Your refund has been processed and should appear within 3-5 business days...', time: 'Yesterday', unread: true },
  { id: 'm3', name: 'Judith Black', avatar: 'https://i.pravatar.cc/80?img=36', subject: 'Design review — homepage v3', preview: 'Left a few comments on the Figma file, mostly around spacing on mobile...', time: 'Yesterday', unread: false },
  { id: 'm4', name: 'Philip Henry', avatar: 'https://i.pravatar.cc/80?img=13', subject: 'Weekly standup notes', preview: 'Sharing notes from this morning — action items are highlighted at the bottom...', time: 'Mon', unread: false },
  { id: 'm5', name: 'Mitchell Cooper', avatar: 'https://i.pravatar.cc/80?img=60', subject: 'New vendor contract draft', preview: 'Legal sent over the redlines, nothing major, mostly clarifying payment terms...', time: 'Mon', unread: false },
]

// ---------- Chat ----------
export const chatContacts = [
  { id: 'c1', name: 'Ronald Robertson', avatar: 'https://i.pravatar.cc/80?img=15', status: 'online', last: 'Sounds good, see you then!' },
  { id: 'c2', name: 'Regina Cooper', avatar: 'https://i.pravatar.cc/80?img=47', status: 'online', last: 'Sent the file over 🎉' },
  { id: 'c3', name: 'Judith Black', avatar: 'https://i.pravatar.cc/80?img=36', status: 'away', last: 'Can we push to 3pm?' },
  { id: 'c4', name: 'Dustin Williamson', avatar: 'https://i.pravatar.cc/80?img=14', status: 'offline', last: 'Thanks a lot!' },
  { id: 'c5', name: 'Calvin Flores', avatar: 'https://i.pravatar.cc/80?img=53', status: 'online', last: 'Typing…' },
]

export const chatMessages = [
  { id: 1, mine: false, text: "Hey! Did you get a chance to look at the new dashboard mock?", time: '10:02 AM' },
  { id: 2, mine: true, text: "Yes, just finished — the charts look really clean.", time: '10:05 AM' },
  { id: 3, mine: true, text: "I left a couple of comments on the spacing though.", time: '10:05 AM' },
  { id: 4, mine: false, text: "Perfect, I'll take a look this afternoon 🙌", time: '10:07 AM' },
  { id: 5, mine: false, text: "Sounds good, see you then!", time: '10:08 AM' },
]

// ---------- Project Management ----------
export const projectsList = [
  { id: 'pr1', name: 'Flower Mobile App', tag: 'Product', progress: 72, due: '28 Aug', team: [21, 22, 23, 24], color: '#5934db' },
  { id: 'pr2', name: 'Brand Refresh 2026', tag: 'Design', progress: 45, due: '02 Sep', team: [25, 26, 27], color: '#f6975c' },
  { id: 'pr3', name: 'Customer Portal Revamp', tag: 'Development', progress: 88, due: '19 Aug', team: [28, 29], color: '#22c3d6' },
  { id: 'pr4', name: 'Q4 Marketing Campaign', tag: 'Marketing', progress: 20, due: '10 Oct', team: [30, 31, 32, 33], color: '#f6c453' },
  { id: 'pr5', name: 'Internal Tools Migration', tag: 'DevOps', progress: 60, due: '05 Sep', team: [34, 35], color: '#818cf8' },
  { id: 'pr6', name: 'Support Center Redesign', tag: 'Design', progress: 33, due: '14 Sep', team: [36, 37, 38], color: '#f6975c' },
]

// ---------- File Manager ----------
export const fileFolders = [
  { id: 'f1', name: 'Design Assets', items: 128, size: '2.4 GB', color: '#5934db' },
  { id: 'f2', name: 'Client Contracts', items: 42, size: '640 MB', color: '#22c3d6' },
  { id: 'f3', name: 'Marketing', items: 76, size: '1.1 GB', color: '#f6975c' },
  { id: 'f4', name: 'Product Photos', items: 214, size: '3.8 GB', color: '#818cf8' },
]

export const recentFiles = [
  { id: 'rf1', name: 'Q3-report.pdf', size: '2.1 MB', type: 'pdf' },
  { id: 'rf2', name: 'homepage-v3.fig', size: '18.4 MB', type: 'figma' },
  { id: 'rf3', name: 'invoice-790841.pdf', size: '340 KB', type: 'pdf' },
  { id: 'rf4', name: 'team-photo.png', size: '4.7 MB', type: 'image' },
  { id: 'rf5', name: 'roadmap.xlsx', size: '1.2 MB', type: 'sheet' },
  { id: 'rf6', name: 'onboarding-script.docx', size: '88 KB', type: 'doc' },
]

// ---------- Notes ----------
export const notesList = [
  { id: 'n1', title: 'Product roadmap ideas', preview: 'Brainstorm for Q4 — voice notes, dark mode, offline sync...', date: '25 Aug', pinned: true },
  { id: 'n2', title: 'Client call takeaways', preview: 'They want the invoice export in CSV and PDF...', date: '24 Aug', pinned: false },
  { id: 'n3', title: 'Design system tokens', preview: 'Spacing scale should stay on a 4px base grid...', date: '22 Aug', pinned: false },
  { id: 'n4', title: 'Hiring — frontend role', preview: 'Shortlist of 5 candidates, panel next Tuesday...', date: '20 Aug', pinned: false },
  { id: 'n5', title: 'Offsite planning', preview: 'Venue options near the lake, budget capped at...', date: '18 Aug', pinned: false },
]

// ---------- Contacts ----------
export const contactsList = [
  { id: 'ct1', name: 'Ronald Robertson', role: 'Product Designer', company: 'Apple Inc', avatar: 'https://i.pravatar.cc/80?img=15', email: 'ronald@apple.com', phone: '+1 234 567 8900' },
  { id: 'ct2', name: 'Regina Cooper', role: 'Project Manager', company: 'Facebook Inc', avatar: 'https://i.pravatar.cc/80?img=47', email: 'regina@fb.com', phone: '+1 234 555 1230' },
  { id: 'ct3', name: 'Judith Black', role: 'Business Analyst', company: 'Google Inc', avatar: 'https://i.pravatar.cc/80?img=36', email: 'judith@google.com', phone: '+1 234 777 4560' },
  { id: 'ct4', name: 'Dustin Williamson', role: 'Web Developer', company: 'Google Inc', avatar: 'https://i.pravatar.cc/80?img=14', email: 'dustin@google.com', phone: '+1 234 888 9910' },
  { id: 'ct5', name: 'Calvin Flores', role: 'Senior Vice President', company: 'Amazon Inc', avatar: 'https://i.pravatar.cc/80?img=53', email: 'calvin@amazon.com', phone: '+1 234 222 3340' },
  { id: 'ct6', name: 'Philip Henry', role: 'Web Developer', company: 'Google Inc', avatar: 'https://i.pravatar.cc/80?img=13', email: 'philip@google.com', phone: '+1 234 909 1122' },
]

export const navSections = [
  {
    title: 'Main Menu',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'layout-grid', path: '/dashboard' },
      { id: 'task', label: 'Task', icon: 'clipboard-list', path: '/task/board' },
      {
        id: 'ecommerce',
        label: 'E-Commerce',
        icon: 'shopping-cart',
        path: '/ecommerce/products',
        children: [
          { label: 'Products', path: '/ecommerce/products' },
          { label: 'Orders', path: '/ecommerce/orders' },
          { label: 'Customers', path: '/ecommerce/customers' },
        ],
      },
      { id: 'calendar', label: 'Calendar', icon: 'calendar', path: '/calendar' },
      { id: 'mail', label: 'Mail', icon: 'mail', badge: 8, path: '/mail' },
      { id: 'chat', label: 'Chat', icon: 'message-circle', path: '/chat' },
      { id: 'projects', label: 'Projects', icon: 'folder-kanban', path: '/projects' },
      { id: 'files', label: 'File Manager', icon: 'folder', path: '/files' },
      { id: 'notes', label: 'Notes', icon: 'sticky-note', path: '/notes' },
      { id: 'contacts', label: 'Contacts', icon: 'contact-round', path: '/contacts' },
    ],
  },
]

export const dashboardVariants = [
  { id: 1, label: 'Overview', path: '/dashboard' },
  { id: 2, label: 'Social', path: '/dashboard/2' },
  { id: 3, label: 'Crypto', path: '/dashboard/3' },
  { id: 4, label: 'Finance', path: '/dashboard/4' },
  { id: 5, label: 'Fitness', path: '/dashboard/5' },
  { id: 6, label: 'CRM', path: '/dashboard/6' },
]

// ---------- Task List (flat) ----------
export const taskListFlat = [
  { id: 'tl1', title: 'Create wireframes for mobile app', tag: 'Design', priority: 'High', due: '22 Aug', status: 'To Do', avatars: ['https://i.pravatar.cc/80?img=21'] },
  { id: 'tl2', title: 'Competitive research doc', tag: 'Research', priority: 'Medium', due: '23 Aug', status: 'To Do', avatars: ['https://i.pravatar.cc/80?img=23'] },
  { id: 'tl3', title: 'Build settings page UI', tag: 'Development', priority: 'High', due: '24 Aug', status: 'In Progress', avatars: ['https://i.pravatar.cc/80?img=24', 'https://i.pravatar.cc/80?img=25'] },
  { id: 'tl4', title: 'Payment gateway integration', tag: 'Development', priority: 'High', due: '25 Aug', status: 'In Progress', avatars: ['https://i.pravatar.cc/80?img=27'] },
  { id: 'tl5', title: 'Dashboard analytics chart QA', tag: 'QA', priority: 'Low', due: '26 Aug', status: 'In Review', avatars: ['https://i.pravatar.cc/80?img=29'] },
  { id: 'tl6', title: 'Landing page hero section', tag: 'Design', priority: 'Medium', due: '19 Aug', status: 'Done', avatars: ['https://i.pravatar.cc/80?img=31'] },
  { id: 'tl7', title: 'Set up CI/CD pipeline', tag: 'DevOps', priority: 'High', due: '18 Aug', status: 'Done', avatars: ['https://i.pravatar.cc/80?img=33'] },
]

// ---------- E-Commerce Orders ----------
export const ordersList = [
  { id: '#790841', customer: 'Regina Cooper', avatar: 'https://i.pravatar.cc/80?img=47', items: 3, amount: '$250.00', payment: 'Credit Card', status: 'Delivered', date: '12.09.2019' },
  { id: '#799894', customer: 'Robert Edwards', avatar: 'https://i.pravatar.cc/80?img=12', items: 1, amount: '$150.00', payment: 'PayPal', status: 'Processing', date: '12.09.2019' },
  { id: '#790857', customer: 'Gloria Mckinney', avatar: 'https://i.pravatar.cc/80?img=32', items: 5, amount: '$560.00', payment: 'Credit Card', status: 'Shipped', date: '11.09.2019' },
  { id: '#790687', customer: 'Randall Fisher', avatar: 'https://i.pravatar.cc/80?img=15', items: 2, amount: '$285.00', payment: 'PayPal', status: 'Cancelled', date: '10.09.2019' },
  { id: '#790612', customer: 'Devon Williamson', avatar: 'https://i.pravatar.cc/80?img=51', items: 4, amount: '$410.00', payment: 'Credit Card', status: 'Delivered', date: '09.09.2019' },
]

// ---------- E-Commerce Customers ----------
export const customersList = [
  { id: 'cu1', name: 'Regina Cooper', avatar: 'https://i.pravatar.cc/80?img=47', email: 'regina@fb.com', orders: 12, spent: '$2,540', location: 'New York, US' },
  { id: 'cu2', name: 'Robert Edwards', avatar: 'https://i.pravatar.cc/80?img=12', email: 'robert@mail.com', orders: 5, spent: '$980', location: 'Austin, US' },
  { id: 'cu3', name: 'Gloria Mckinney', avatar: 'https://i.pravatar.cc/80?img=32', email: 'gloria@mail.com', orders: 27, spent: '$6,120', location: 'Seattle, US' },
  { id: 'cu4', name: 'Randall Fisher', avatar: 'https://i.pravatar.cc/80?img=15', email: 'randall@mail.com', orders: 3, spent: '$410', location: 'Denver, US' },
  { id: 'cu5', name: 'Devon Williamson', avatar: 'https://i.pravatar.cc/80?img=51', email: 'devon@mail.com', orders: 19, spent: '$3,860', location: 'Miami, US' },
]

// ---------- Current user (shown in topbar / account menu) ----------
export const currentUser = {
  name: 'Suriya',
  role: 'Project Manager',
  avatar: 'https://i.pravatar.cc/64?img=68',
}

// ---------- Notifications ----------
export const notificationsList = [
  { id: 'n1', title: 'New order received', desc: 'Regina Cooper placed order #790841', time: '2m ago', unread: true, tag: 'order' },
  { id: 'n2', title: 'Server backup completed', desc: 'Nightly backup finished successfully', time: '1h ago', unread: true, tag: 'system' },
  { id: 'n3', title: 'New comment', desc: 'Philip Henry commented on Brand Refresh 2026', time: '3h ago', unread: true, tag: 'comment' },
  { id: 'n4', title: 'Task completed', desc: 'Dashboard analytics chart QA marked done', time: 'Yesterday', unread: false, tag: 'task' },
  { id: 'n5', title: 'New customer', desc: 'Gloria Mckinney signed up via partner program', time: 'Yesterday', unread: false, tag: 'customer' },
]
