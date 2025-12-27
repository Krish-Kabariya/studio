'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { Equipment, Team, Technician, Ticket } from '@/lib/types';
import React from 'react';

type AddTicketDialogProps = {
  children: React.ReactNode;
  equipments: Equipment[];
  teams: Team[];
  technicians: Technician[];
  onTicketCreated?: (newTicket: Ticket) => void;
};

export function AddTicketDialog({
  children,
  equipments,
  teams,
  technicians,
  onTicketCreated,
}: AddTicketDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [subject, setSubject] = React.useState('');
  const [equipmentId, setEquipmentId] = React.useState('');
  const [teamId, setTeamId] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !equipmentId || !teamId) {
      alert('Please fill all fields');
      return;
    }

    const newTicket: Ticket = {
      id: `ticket-${Date.now()}`,
      subject,
      equipmentId,
      teamId,
      status: 'New',
      isPreventive: false,
      createdAt: new Date(),
    };

    onTicketCreated?.(newTicket);
    setOpen(false);
    setSubject('');
    setEquipmentId('');
    setTeamId('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create New Ticket</DialogTitle>
            <DialogDescription>
              Fill in the details for the new maintenance ticket.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="subject" className="text-right">
                Subject
              </Label>
              <Input
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="equipment" className="text-right">
                Equipment
              </Label>
              <Select onValueChange={setEquipmentId} value={equipmentId} required>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select equipment" />
                </SelectTrigger>
                <SelectContent>
                  {equipments
                    .filter((eq) => eq.status === 'Active')
                    .map((eq) => (
                      <SelectItem key={eq.id} value={eq.id}>
                        {eq.name} ({eq.serialNumber})
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="team" className="text-right">
                Team
              </Label>
              <Select onValueChange={setTeamId} value={teamId} required>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select team" />
                </SelectTrigger>
                <SelectContent>
                  {teams.map((team) => (
                    <SelectItem key={team.id} value={team.id}>
                      {team.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Create Ticket</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
