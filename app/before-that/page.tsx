import type { Metadata } from 'next';
import Panel from '@/components/Panel';
import TimelineRow from '@/components/TimelineRow';
import Window from '@/components/Window';

export const metadata: Metadata = { title: 'Before that' };

export default function BeforeThatPage() {
  return (
    <Window id="before" title="Before that" titleAs="h1">
      <Panel variant="flush">
        <TimelineRow
          date="Nov 2025 – Feb 2026"
          role="Team Lead, Registration Staff"
          org="World Governments Summit 2026"
        >
          Led the registration team and registered and verified participants in Salesforce,
          including manual registration for over 600 participants.
        </TimelineRow>
        <TimelineRow
          date="Sep 2024 – Mar 2025"
          role="Software Developer"
          org="DSAM Tech Hub Trading LLC | Dahabshiil Electronics"
        >
          Designed and deployed a retail application end to end as its software architect: a
          Flutter app for Android and iOS and a WordPress site, connected through secure APIs.
        </TimelineRow>
        <TimelineRow
          date="Feb 2023 – Aug 2023"
          role="Android Developer"
          org="Apex Computer Solution Co. L.L.C."
        >
          Built an integrated testing environment that connects to the main Android payment
          application through explicit intents (
          <a href="https://sway.cloud.microsoft/MuXszcRinWn2pLSR?ref=Link">Chreq</a>), and
          AmountHelper, a reusable component for amount entry and currency detection.
        </TimelineRow>
        <TimelineRow
          date="2021 – 2024"
          role="BSc (Hons) Creative Computing"
          org="Bath Spa University, UK"
        >
          First Class Honours (72.4%), Academic Gold Medalist. With my team I built{' '}
          <a href="https://sway.cloud.microsoft/eEPEANjwkPh9U95Q?ref=Link">Bath Man</a>, a robot
          powered by OpenAI on Arduino and ESP32.
        </TimelineRow>
      </Panel>
    </Window>
  );
}
