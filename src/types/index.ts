import { ReactNode } from "react";

export interface IRouteItem {
  path: string;
  element: ReactNode;
  layout?: ({ children }: { children: ReactNode }) => ReactNode;
  Guards?: ({ children }: { children: ReactNode }) => ReactNode;
}

export interface IAuthData {
  email: string;
  password: string;
  name: string;
}
export interface IButton {
  text: string;
  onClick: () => void;
}

export interface IHeader {
  title: string;
  subtitle: string;
}

export interface IRedirect {
  content: string;
  to: string;
  title: string;
}
export interface IJob {
  id: number;
  title: string;
  description: string;
  deadline: string;
  job_image: string;
  open_seats: number;
  department: string;
  skills: string;
  [key: string]: any;
}
export interface ISubmission {
  email: string;
  user_id:string;
  full_name: string;
  resume: string;
  letter: string;
  bio: string;
  time_zone: string;
  jobId: number;
  country: string;
  role: string;
  profile_image: string;
  portfolio: URL;
}
export interface IUser {
  id: string;
  name: string;
  avatar: string;
  email: string;
  hiring_date: string;
  role: string;
  experience: string;
  portfolio: string;
  specialty: string;
  department: string;
  phone_number: string;
  rate_per_month: number;
  [key: string]: any;
}
