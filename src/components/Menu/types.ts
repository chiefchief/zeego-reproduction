export type MenuItem = {
  id: string;
  title: string;
  subtitle?: string;
};

export type MenuGroup<T = MenuItem> = {
  id: string;
  title?: string;
  data: T[];
};
