'use client';

import React, { useState, useMemo } from 'react';
import type { Equipment, Team } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Filter } from 'lucide-react';
import Image from 'next/image';
import { format } from 'date-fns';
import { Card } from './ui/card';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function EquipmentTable({
  initialEquipment,
  teams,
}: {
  initialEquipment: Equipment[];
  teams: Team[];
}) {
  const [equipmentList] = useState<Equipment[]>(initialEquipment);
  const [teamFilter, setTeamFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const router = useRouter();

  const filteredEquipment = useMemo(() => {
    return equipmentList.filter((equipment) => {
      const teamMatch = teamFilter === 'all' || equipment.teamId === teamFilter;
      const statusMatch = statusFilter === 'all' || equipment.status === statusFilter;
      return teamMatch && statusMatch;
    });
  }, [equipmentList, teamFilter, statusFilter]);

  const getTeamName = (teamId: string) => teams.find((t) => t.id === teamId)?.name || 'N/A';

  const handleRowClick = (equipmentId: string) => {
    router.push(`/equipment/${equipmentId}`);
  };

  return (
    <div>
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
        <div className="w-64">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by status..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Unusable">Unusable</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <Card className="border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Serial Number</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assigned Team</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Warranty End</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEquipment.map((equipment) => (
              <TableRow key={equipment.id} onClick={() => handleRowClick(equipment.id)} className="cursor-pointer">
                <TableCell>
                  <Image
                    src={equipment.imageUrl}
                    alt={equipment.name}
                    width={64}
                    height={48}
                    className="rounded-md object-cover"
                    data-ai-hint={equipment.imageHint}
                  />
                </TableCell>
                <TableCell className="font-medium">{equipment.name}</TableCell>
                <TableCell>{equipment.serialNumber}</TableCell>
                <TableCell>
                  <Badge
                    variant={equipment.status === 'Active' ? 'default' : 'destructive'}
                    className={equipment.status === 'Active' ? 'bg-green-500/20 text-green-700 border-green-500/30' : ''}
                  >
                    {equipment.status}
                  </Badge>
                </TableCell>
                <TableCell>{getTeamName(equipment.teamId)}</TableCell>
                <TableCell>{equipment.location}</TableCell>
                <TableCell>{format(equipment.warrantyEndDate, 'PPP')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
