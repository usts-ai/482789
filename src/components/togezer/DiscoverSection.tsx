import React from 'react';
import { HeroParallax } from './HeroParallax';
import { EventCards } from './EventCards';
import { EngagementChart } from './EngagementChart';

export function DiscoverSection() {
  return (
    <div className="space-y-6">
      <HeroParallax />
      <EventCards />
      <EngagementChart />
    </div>
  );
}
