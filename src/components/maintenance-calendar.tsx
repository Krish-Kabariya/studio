'use client';

import React, { useState } from 'react';
import type { Ticket, Equipment } from '@/lib/types';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { isSameDay, format } from 'date-fns';
import { CalendarCheck, Wrench } from 'lucide-react';

export function MaintenanceCalendar({
  tickets,
  equipment,
}: {
  tickets: Ticket[];
  equipment: Equipment[];
}) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const selectedDayTickets = date
    ? tickets.filter((ticket) => ticket.scheduledDate && isSameDay(ticket.scheduledDate, date))
    : [];

  const getEquipmentName = (equipmentId: string) => {
    return equipment.find((e) => e.id === equipmentId)?.name || 'Unknown Equipment';
  };

  const scheduledDates = tickets.reduce((acc, ticket) => {
    if (ticket.scheduledDate) {
      acc.add(format(ticket.scheduledDate, 'yyyy-MM-dd'));
    }
    return acc;
  }, new Set<string>());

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
              modifiers={{
                scheduled: (day) => scheduledDates.has(format(day, 'yyyy-MM-dd')),
              }}
              modifiersClassNames={{
                scheduled: 'relative',
              }}
              components={{
                DayContent: ({ date, ...props }) => {
                  const dateStr = format(date, 'yyyy-MM-dd');
                  const isScheduled = scheduledDates.has(dateStr);
                  return (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <span>{format(date, 'd')}</span>
                      {isScheduled && (
                        <div className="absolute bottom-1 w-1.5 h-1.5 bg-accent rounded-full group-hover:bg-accent-foreground transition-colors" />
                      )}
                    </div>
                  );
                },
              }}
              classNames={{
                day: cn(
                  buttonVariants({ variant: 'ghost' }),
                  'h-9 w-9 p-0 font-normal rounded-full group'
                ),
                day_selected:
                  'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground',
                day_today: 'bg-accent text-accent-foreground',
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
            <CardDescription>
                {selectedDayTickets.length > 0
                    ? `${selectedDayTickets.length} task(s) scheduled.`
                    : 'No tasks scheduled for this day.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedDayTickets.length > 0 ? (
              <ul className="space-y-4">
                {selectedDayTickets.map((ticket) => (
                  <li key={ticket.id} className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="bg-primary/10 text-primary p-2 rounded-full">
                        <Wrench className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                        <p className="font-semibold">{ticket.subject}</p>
                        <p className="text-sm text-muted-foreground">
                        {getEquipmentName(ticket.equipmentId)}
                        </p>
                        <Badge variant="secondary" className="mt-2">{ticket.status}</Badge>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center text-muted-foreground py-12 flex flex-col items-center">
                <CalendarCheck className="w-16 h-16 mb-4 text-muted" />
                <p className="font-semibold">All Clear!</p>
                <p className="text-sm">
                  No scheduled maintenance for this day.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Minimal but necessary cn and buttonVariants for compilation
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
