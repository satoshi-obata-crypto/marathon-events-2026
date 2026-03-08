export type DistanceCategory =
  | 'full'
  | 'half'
  | '10k'
  | '5k'
  | 'trail'
  | 'ultra'
  | 'relay'
  | 'other';

export type EventStatus =
  | 'upcoming'
  | 'open'
  | 'closed'
  | 'cancelled'
  | 'finished';

export type Surface = 'road' | 'trail' | 'track' | 'mixed';

export interface Distance {
  label: string;
  km: number;
  category: DistanceCategory;
  capacity?: number;
  entryFee?: number;
}

export interface Venue {
  name: string;
  address: string;
  prefecture: string;
  prefectureCode: string;
  lat?: number;
  lng?: number;
}

export interface EntryPeriod {
  opensAt: string;
  closesAt: string;
  url?: string;
  platform?: string;
}

export interface MarathonEvent {
  id: string;
  name: string;
  edition?: string;
  status: EventStatus;
  raceDate: string;
  raceDateEnd?: string;
  venue: Venue;
  distances: Distance[];
  isOfficial: boolean;
  surface: Surface;
  website?: string;
  entryPeriod?: EntryPeriod;
  tags?: string[];
  description?: string;
  lastUpdated: string;
  dataSource?: string;
}
