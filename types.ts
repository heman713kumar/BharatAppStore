import React from 'react';

export interface AppReview {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  helpfulCount: number;
}

export interface AppVersion {
  version: string;
  date: string;
  changes: string[];
}

export interface AppData {
  id: string;
  name: string;
  developer: string; // Department name
  category: string;
  iconUrl: string;
  rating: number;
  downloads: string;
  size: string;
  description: string;
  screenshots: string[];
  reviews: AppReview[];
  versions: AppVersion[];
  tags: string[];
  isVerified: boolean;
  minAndroidVer: string;
  lastUpdated: string;
}

export interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  icon: React.ReactNode;
}