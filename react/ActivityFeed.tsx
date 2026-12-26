import { Timeline } from './Timeline';
export function ActivityFeed(props: Parameters<typeof Timeline>[0]) { return <section aria-label="Activity feed"><Timeline {...props} /></section>; }
