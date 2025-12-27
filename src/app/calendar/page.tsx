import { tickets, equipment } from '@/lib/data';
import { MaintenanceCalendar } from '@/components/maintenance-calendar';
import { PageHeader } from '@/components/page-header';

export default function CalendarPage() {
  const preventiveTickets = tickets.filter(t => t.isPreventive && t.scheduledDate);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Maintenance Calendar"
        description="View scheduled preventive maintenance tasks."
      />
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <MaintenanceCalendar tickets={preventiveTickets} equipment={equipment} />
      </main>
    </div>
  );
}
