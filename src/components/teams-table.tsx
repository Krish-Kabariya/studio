'use client';

import React, { useState } from 'react';
import type { Team, Technician } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from './ui/badge';
import { useRouter } from 'next/navigation';

const getInitials = (name: string) => {
  const names = name.split(' ');
  if (names.length > 1) {
    return `${names[0][0]}${names[names.length - 1][0]}`;
  }
  return name.substring(0, 2);
};

export function TeamsTable({
  initialTeams,
  initialTechnicians,
}: {
  initialTeams: Team[];
  initialTechnicians: Technician[];
}) {
  const [teams] = useState<Team[]>(initialTeams);
  const [technicians] = useState<Technician[]>(initialTechnicians);
  const router = useRouter();

  const handleTeamClick = (teamId: string) => {
    router.push(`/teams/${teamId}`);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {teams.map((team) => (
        <Card key={team.id} onClick={() => handleTeamClick(team.id)} className="cursor-pointer hover:border-primary transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              {team.name}
              <Badge variant="secondary">{technicians.filter(t => t.teamId === team.id).length} members</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Technician</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {technicians
                  .filter((technician) => technician.teamId === team.id)
                  .map((technician) => (
                    <TableRow key={technician.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage />
                            <AvatarFallback>{getInitials(technician.name)}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{technician.name}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
