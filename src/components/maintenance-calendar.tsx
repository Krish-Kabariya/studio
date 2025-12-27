'use client';

import React, { useState } from 'react';
import type { Ticket, Equipment } from '@/lib/types';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { isSameDay, format } from 'date-fns';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from '@/lib/utils';
import { Package } from 'lucide-react';


const DayWithScheduledTask = ({ date, tickets, equipment }: { date: Date, tickets: Ticket[], equipment: Equipment[]}) => {
  const getEquipmentName = (equipmentId: string) => {
    return equipment.find((e) => e.id === equipmentId)?.name || 'Unknown Equipment';
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className='relative w-full h-full flex items-center justify-center'>
          {format(date, "d")}
          {tickets.length > 0 && (
             <div className="absolute bottom-1 w-1 h-1 bg-accent rounded-full" />
          )}
        </div>
      </PopoverTrigger>
      <PopoverContent className='w-80'>
         <h4 className="font-medium text-sm mb-2">Tasks for {format(date, "PPP")}</h4>
         <ul className="space-y-2">
            {tickets.map(ticket => (
              <li key={ticket.id} className="text-sm">
                <p className="font-semibold">{ticket.subject}</p>
                <div className="text-xs text-muted-foreground space-y-1 mt-1">
                  <div className="flex items-center gap-2">
                    <Package className="h-3 w-3" />
                    <span>{getEquipmentName(ticket.equipmentId)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
      </PopoverContent>
    </Popover>
  )
}

export function MaintenanceCalendar({
  tickets,
  equipment,
}: {
  tickets: Ticket[];
  equipment: Equipment[];
}) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const scheduledDates = tickets.reduce((acc, ticket) => {
    if (ticket.scheduledDate) {
      const dateStr = format(ticket.scheduledDate, 'yyyy-MM-dd');
      if (!acc[dateStr]) {
        acc[dateStr] = [];
      }
      acc[dateStr].push(ticket);
    }
    return acc;
  }, {} as Record<string, Ticket[]>);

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
              components={{
                DayContent: ({ date }) => {
                  const dateStr = format(date, 'yyyy-MM-dd');
                  const dayTickets = scheduledDates[dateStr] || [];
                  return <DayWithScheduledTask date={date} tickets={dayTickets} equipment={equipment} />
                },
              }}
               classNames={{
                day_selected:
                  "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground rounded-full",
                day_today: "bg-accent text-accent-foreground rounded-full",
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
