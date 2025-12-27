'use client';

import React, { useState } from 'react';
import type { Ticket, Equipment } from '@/lib/types';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { isSameDay, format } from 'date-fns';

export function MaintenanceCalendar({
  tickets,
  equipment,
}: {
  tickets: Ticket[];
  equipment: Equipment[];
}) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const scheduledDates = tickets.map((ticket) => ticket.scheduledDate as Date);

  const selectedDayTickets = date
    ? tickets.filter((ticket) => ticket.scheduledDate && isSameDay(ticket.scheduledDate, date))
    : [];

  const getEquipmentName = (equipmentId: string) => {
    return equipment.find((e) => e.id === equipmentId)?.name || 'Unknown Equipment';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="w-full"
              modifiers={{ scheduled: scheduledDates }}
              modifiersStyles={{
                scheduled: {
                  border: '2px solid hsl(var(--accent))',
                  borderRadius: 'var(--radius)',
                },
              }}
            />
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>
              Tasks for {date ? format(date, 'PPP') : 'selected day'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDayTickets.length > 0 ? (
              <ul className="space-y-4">
                {selectedDayTickets.map((ticket) => (
                  <li key={ticket.id} className="p-4 bg-muted/50 rounded-lg">
                    <p className="font-semibold">{ticket.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      {getEquipmentName(ticket.equipmentId)}
                    </p>
                    <Badge variant="secondary" className="mt-2">{ticket.status}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                No scheduled tasks for this day.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
