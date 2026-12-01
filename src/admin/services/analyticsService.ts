import adminApiClient from './adminApiClient';
import type { ApiResponse } from '../types/admin';

export interface AnalyticsOverview {
  today_views: number;
  today_visitors: number;
  period_views: number;
  period_visitors: number;
  total_views: number;
  total_visitors: number;
}

export interface DailyTrendItem {
  date: string;
  label: string;
  views: number;
  visitors: number;
}

export interface TopPageItem {
  path: string;
  views: number;
  visitors: number;
}

export interface TopLocationItem {
  city: string;
  region: string;
  country: string;
  views: number;
  visitors: number;
}

export interface ReferrerItem {
  source: string;
  views: number;
}

export interface RecentVisitItem {
  id: number;
  path: string;
  city: string | null;
  region: string | null;
  device_type: 'mobile' | 'desktop' | 'tablet' | string;
  referrer: string | null;
  created_at: string;
}

export interface AnalyticsSummary {
  days: number;
  overview: AnalyticsOverview;
  daily_trend: DailyTrendItem[];
  top_pages: TopPageItem[];
  top_locations: TopLocationItem[];
  devices: {
    mobile: number;
    desktop: number;
    tablet: number;
  };
  referrers: ReferrerItem[];
  recent_visits: RecentVisitItem[];
}

export const analyticsService = {
  async getSummary(days: 7 | 14 | 30 = 30): Promise<AnalyticsSummary> {
    const res = await adminApiClient.get<ApiResponse<AnalyticsSummary>>('/analytics/summary', {
      params: { days },
    });
    return res.data.data;
  },
};
