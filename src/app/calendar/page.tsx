
'use client';

import { useState, useMemo } from 'react';
import { PageHeader } from '@/components/page-header';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { tickets as initialTickets, equipment as initialEquipment } from '@/lib/data';
import type { Ticket, Equipment } from '@/lib/types';
import { format, isSameDay } from 'date-fns';
import { Wrench } from 'lucide-react';

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [tickets] = useState<Ticket[]>(initialTickets);
  const [equipment] = useState<Equipment[]>(initialEquipment);

  const scheduledTickets = useMemo(() => {
    return tickets.filter(
      (ticket) => ticket.isPreventive && ticket.scheduledDate
    );
  }, [tickets]);

  const selectedDayTickets = useMemo(() => {
    if (!date) return [];
    return scheduledTickets.filter((ticket) =>
      isSameDay(ticket.scheduledDate!, date)
    );
  }, [scheduledTickets, date]);

  const getEquipmentName = (equipmentId: string) => {
    return equipment.find((eq) => eq.id === equipmentId)?.name || 'Unknown Equipment';
  };

  const scheduledDays = useMemo(() => {
    return scheduledTickets.map((ticket) => ticket.scheduledDate!);
  }, [scheduledTickets]);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Maintenance Calendar"
        description="View and manage scheduled preventive maintenance."
      />
      <main className="flex-1 overflow-auto p-4 md:p-6 grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-0">
               <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                modifiers={{ scheduled: scheduledDays }}
                modifiersStyles={{
                  scheduled: {
                    borderColor: 'hsl(var(--primary))',
                    borderWidth: '2px',
                    borderRadius: 'var(--radius)',
                  },
                }}
                className="p-3"
              />
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-1">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>
                Tasks for {date ? format(date, 'PPP') : '...'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedDayTickets.length > 0 ? (
                <div className="space-y-4">
                  {selectedDayTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                    >
                      <p className="font-semibold">{ticket.subject}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Wrench className="w-4 h-4" />
                        <span>{getEquipmentName(ticket.equipmentId)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <p>No scheduled tasks for this day.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
