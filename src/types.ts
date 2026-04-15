export interface Node {
  id: string;
  name: string;
  url: string;
  status: 'LIVE' | 'STAGING' | 'OFFLINE';
  visitors: string;
  uptime?: string;
  build?: string;
  image: string;
}

export interface TelemetryData {
  time: string;
  value: number;
}

export interface SystemStatusItem {
  label: string;
  status: 'OPERATIONAL' | 'OPTIMAL' | 'SECURE' | 'DEGRADED';
}
