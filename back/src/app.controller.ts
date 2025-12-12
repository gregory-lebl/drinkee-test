import { Controller, Get, HttpStatus } from '@nestjs/common';
import { AppService } from './app.service';
import type { Event } from './types/Event';
import type { StatsSummary } from './types/StatsSummary';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get("events")
  getEvents(): Event[] {
    return this.appService.getEvents();
  }

  @Get("stats/summary")
  getStats(): StatsSummary {
    return this.appService.getStatsSummary();
  }
}
