import { teams, technicians } from '@/lib/data';
import { TeamsTable } from '@/components/teams-table';
import { PageHeader } from '@/components/page-header';

export default function TeamsPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Teams"
        description="Manage your maintenance teams and technicians."
      />
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <TeamsTable initialTeams={teams} initialTechnicians={technicians} />
      </main>
    </div>
  );
}
