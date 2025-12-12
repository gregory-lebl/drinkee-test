import { Injectable } from '@nestjs/common';
import { Event } from './types/Event';
import { StatsSummary } from './types/StatsSummary';

const events: Event[] = [
  {
    id: 1,
    name: 'OM vs Brest',
    date: '2025-06-15',
    venue: 'Orange Vélodrome',
    liters: 780.5,
    revenue_eur: 40250
  },
  {
    id: 2,
    name: 'Delta J1',
    date: '2025-07-04',
    venue: 'Marseille',
    liters: 520.2,
    revenue_eur: 28500
  },
  {
    id: 3,
    name: 'Delta J2',
    date: '2025-07-05',
    venue: 'Marseille',
    liters: 610.0,
    revenue_eur: 31200
  },
  {
    id: 4,
    name: 'Family Piknik',
    date: '2025-08-24',
    venue: 'Montpellier',
    liters: 230.0,
    revenue_eur: 11200
  },
  {
    id: 5,
    name: 'Match amical',
    date: '2025-09-02',
    venue: 'Nantes',
    liters: 95.7,
    revenue_eur: 5100
  }
];

@Injectable()
export class AppService {
  getEvents(): Event[] {
    return events;
  }

  getStatsSummary(): StatsSummary {
    const totalLiters = Math.round(events.reduce((sum, event) => sum + event.liters, 0));
    const totalRevenue = events.reduce((sum, event) => sum + event.revenue_eur, 0);
    const venues = [...new Set(events.map(event => event.venue))];

    return {
      totalLiters,
      totalRevenue,
      venues
    };
  }
}
