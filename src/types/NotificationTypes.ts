export interface NotificationResponse {
  id: number;
  notificationType: string;
  title: string;
  message: string;
  createdAt: string;
  recipientEmail: string | null;
  read: boolean;
}
export interface NotificationPageMetadata {
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
}

export interface NotificationPageResponse {
  content: NotificationResponse[];
  page: NotificationPageMetadata;
}

export type NotificationFilter = "ALL" | "UNREAD" | "READ";

export interface UnreadCountResponse {
  unreadCount: number;
}

export interface NotificationQueryParams {
  query?: string;
  filter?: NotificationFilter;
  page?: number;
  size?: number;
  sortBy?: string;
  direction?: "asc" | "desc";
}
