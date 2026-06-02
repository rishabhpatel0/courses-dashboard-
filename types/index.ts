export interface Course {
  id: string;
  title: string;
  progress: number; // 0 to 100
  icon_name: string; // Dynamic mapping to Lucide React icons
  created_at: string;
}

export interface SidebarItem {
  name: string;
  href: string;
  icon_name: string;
}
