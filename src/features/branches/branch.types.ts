export interface Branch {
  id: number;
  slug: string;
  name: string;
  city: string;
  province: string;
  address: string;
  phone: string;
  email: string;
  hoursWeekday: string;
  hoursSaturday: string;
  mapQuery: string;
  tagline: string;
  image: string;
  isFlagship: boolean;
  sortOrder: number;
}

export interface BranchOption {
  id: number;
  name: string;
  city: string;
}
