'use client';

import React, { useState, useMemo, DragEvent } from 'react';
import type { Ticket, TicketStatus, Equipment, Team } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package, HardHat, Sparkles, Loader, CheckCircle2, Trash2, Filter } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { formatDistanceToNow } from 'date-fns';

const statusConfig: Record<
  TicketStatus,
  { icon: React.ElementType; title: string; color: string }
> = {
  'New': { icon: Sparkles, title: 'New', color: 'bg-blue-500' },
  'In Progress': { icon: Loader, title: 'In Progress', color: 'bg-yellow-500' },
  'Repaired': { icon: CheckCircle2, title: 'Repaired', color: 'bg-green-500' },
  'Scrap': { icon: Trash2, title: 'Scrap', color: 'bg-red-500' },
};

const TicketCard = ({ ticket, equipment }: { ticket: Ticket; equipment?: Equipment }) => (
  <Card
    draggable
    onDragStart={(e) => {
      e.dataTransfer.setData('ticketId', ticket.id);
    }}
    className="mb-3 cursor-grab active:cursor-grabbing bg-card hover:bg-muted/50 transition-colors duration-200"
  >
    <CardContent className="p-4">
      <p className="font-semibold text-sm mb-2">{ticket.subject}</p>
      {equipment && (
        <div className="text-xs text-muted-foreground space-y-1">
          <div className="flex items-center gap-2">
            <Package className="h-3 w-3" />
            <span>{equipment.name}</span>
          </div>
          <p className="text-xs text-muted-foreground pt-2">
            {formatDistanceToNow(ticket.createdAt, { addSuffix: true })}
          </p>
        </div>
      )}
    </CardContent>
  </Card>
);

const KanbanColumn = ({
  status,
  tickets,
  allEquipment,
  onDrop,
}: {
  status: TicketStatus;
  tickets: Ticket[];
  allEquipment: Equipment[];
  onDrop: (ticketId: string, newStatus: TicketStatus) => void;
}) => {
  const [isOver, setIsOver] = useState(false);
  const config = statusConfig[status];

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => setIsOver(false);
  
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const ticketId = e.dataTransfer.getData('ticketId');
    onDrop(ticketId, status);
    setIsOver(false);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex-1 rounded-lg transition-colors duration-300 ${isOver ? 'bg-secondary' : 'bg-muted/40'}`}
    >
      <div className="p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-2 h-6 rounded-full ${config.color}`} />
          <h2 className="font-semibold text-lg">{config.title}</h2>
          <Badge variant="secondary" className="ml-auto">{tickets.length}</Badge>
        </div>
        <div className="space-y-3 min-h-[200px]">
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              equipment={allEquipment.find((e) => e.id === ticket.equipmentId)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const KanbanBoard = ({
  initialTickets,
  initialEquipment,
  teams,
}: {
  initialTickets: Ticket[];
  initialEquipment: Equipment[];
  teams: Team[];
}) => {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [equipments, setEquipments] = useState<Equipment[]>(initialEquipment);
  const [teamFilter, setTeamFilter] = useState('all');

  const onTicketCreated = (newTicket: Ticket) => {
    setTickets(prev => [newTicket, ...prev]);
  };

  const handleDrop = (ticketId: string, newStatus: TicketStatus) => {
    const droppedTicket = tickets.find((t) => t.id === ticketId);
    if (!droppedTicket || droppedTicket.status === newStatus) return;

    setTickets((prevTickets) =>
      prevTickets.map((t) => (t.id === ticketId ? { ...t, status: newStatus } : t))
    );

    if (newStatus === 'Scrap') {
      setEquipments((prevEquipments) =>
        prevEquipments.map((eq) =>
          eq.id === droppedTicket.equipmentId ? { ...eq, status: 'Unusable' } : eq
        )
      );
    }
  };

  const filteredTickets = useMemo(() => {
    if (teamFilter === 'all') return tickets;
    return tickets.filter((ticket) => ticket.teamId === teamFilter);
  }, [tickets, teamFilter]);

  const columns = Object.keys(statusConfig) as TicketStatus[];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-4 mb-6">
        <Filter className="w-5 h-5 text-muted-foreground" />
        <div className="w-64">
          <Select value={teamFilter} onValueChange={setTeamFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by team..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Teams</SelectItem>
              {teams.map((team) => (
                <SelectItem key={team.id} value={team.id}>
                  {team.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tickets={filteredTickets.filter((t) => t.status === status)}
            allEquipment={equipments}
            onDrop={handleDrop}
          />
        ))}
      </div>
    </div>
  );
};
