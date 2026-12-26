import { router } from '@inertiajs/react';
import {
  AccountMenu, Dashboard, DashboardShell, DashboardWidget, DashboardMetric,
  InsightList, SearchPalette,
  type DashboardNavItem, type AccountMenuItem, type SearchItem, type Insight,
} from '../../react';

type Props = {
  workspace: string;
  navigation: DashboardNavItem[];
  account: { name: string; role: string; initials: string; items: AccountMenuItem[] };
  searchItems: (SearchItem & { href: string })[];
  insights: Insight[];
  metrics: { label: string; value: string | number; change?: string; sparkline?: number[] }[];
  logoutUrl: string;
};

// The host supplies authorized URLs and data in the Inertia page props.
export default function DashboardPage({ workspace, navigation, account, searchItems, insights, metrics, logoutUrl }: Props) {
  return <DashboardShell brand="Northstar" workspace={workspace} items={navigation}
    account={<AccountMenu {...account} onAction={key => {
      if (key === 'logout') router.post(logoutUrl);
    }} />}
    toolbar={<SearchPalette items={searchItems} onSelect={item => {
      const destination = searchItems.find(entry => entry.id === item.id);
      if (destination) router.visit(destination.href);
    }} />}>
    <Dashboard title="Workspace overview" description="A summary of your workspace.">
      {metrics.map(metric => <DashboardMetric key={metric.label} {...metric} />)}
      <DashboardWidget title="Needs attention" span="full">
        <InsightList items={insights} />
      </DashboardWidget>
    </Dashboard>
  </DashboardShell>;
}
