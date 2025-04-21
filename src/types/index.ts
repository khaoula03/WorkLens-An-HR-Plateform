import { ReactElement, ReactNode } from "react";

export interface IRouteItem {
  path: string;
  element: ReactNode;
  layout?: ({ children }: { children: ReactNode }) => ReactNode;
  Guards?: (({ children }: { children: ReactNode }) => ReactElement)[];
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
}
export interface ISubmission {
  email: string;
  name: string;
  resume: string;
  letter: string;
  bio: string;
  time_zone: string;
  jobId: number;
  country: string;
  role: string;
  profile_image: string;
}
