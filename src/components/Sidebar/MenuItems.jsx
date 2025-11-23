import { 
  LayoutDashboard, 
  Users, 
  Globe, 
  MapPin, 
  Calendar 
} from 'lucide-react';

export const menuItems = [
  {
    name: 'Dashboard',
    icon: LayoutDashboard,
    path: '/'
  },
  {
    name: 'Employee',
    icon: Users,
    path: '/employees',
    submenu: [
      { name: 'Country', icon: Globe, path: '/employees/country' },
      { name: 'State', icon: MapPin, path: '/employee/state' },
      { name: 'Religion', icon: Calendar, path: '/employee/religion' }
    ]
  }
];

export default menuItems;