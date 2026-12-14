import Panel from './Panel';
import TimelineRow from './TimelineRow';
import Window from './Window';

/** Before that timeline. `embedded` drops the Window (the h1 title bar) for the Explorer tab. */
export default function BeforeThatContent({ embedded = false }: { embedded?: boolean }) {
  const timeline = (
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
        date="2021 – 2024"
        role="BSc (Hons) Creative Computing"
        org="Bath Spa University, UK"
      >
        First Class Honours (72.4%), Academic Gold Medalist. With my team I built{' '}
        <a href="https://sway.cloud.microsoft/eEPEANjwkPh9U95Q?ref=Link">Bath Man</a>, a robot
        powered by OpenAI on Arduino and ESP32.
      </TimelineRow>
    </Panel>
  );
  if (embedded) return timeline;
  return (
    <Window id="before" title="Before that" titleAs="h1">
      {timeline}
    </Window>
  );
}
