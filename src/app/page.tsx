
'use client';
import { KanbanBoard } from '@/components/kanban-board';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { tickets as initialTickets, equipment, teams, technicians } from '@/lib/data';
import { PlusCircle } from 'lucide-react';
import { AddTicketDialog } from '@/components/add-ticket-dialog';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Ticket } from '@/lib/types';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);
  
  const handleTicketCreated = (newTicket: Ticket) => {
    setTickets(prevTickets => [newTicket, ...prevTickets]);
  };

  if (isUserLoading || !user) {
    // You can show a loading spinner here
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Maintenance Dashboard"
        description="Visualize and manage maintenance tickets."
      >
        <AddTicketDialog
          equipments={equipment}
          teams={teams}
          technicians={technicians}
          onTicketCreated={handleTicketCreated}
        >
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Ticket
          </Button>
        </AddTicketDialog>
      </PageHeader>
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <KanbanBoard tickets={tickets} initialEquipment={equipment} teams={teams} />
      </main>
    </div>
  );
}
