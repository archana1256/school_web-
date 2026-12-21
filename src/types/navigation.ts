export interface NavigationChild {
    label: string;
    href: string;
    description?: string;
  }
  
  export interface NavigationItem {
    label: string;
    href: string;
    children?: NavigationChild[];
  }