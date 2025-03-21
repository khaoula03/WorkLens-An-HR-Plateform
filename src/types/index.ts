import { ReactNode } from "react";

export interface IRouteItem {
  path: string;
  element: ReactNode;
}

export interface IAuthData {
  email: string;
  password: string;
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
