import { PageHeader } from '@/components/page-header';
import { equipment, tickets, teams, technicians } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format, isAfter } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { MoreVertical, ShieldCheck, ShieldOff } from 'lucide-react';

export default function EquipmentDetailPage({ params }: { params: { id: string } }) {
  const equipmentItem = equipment.find((e) => e.id === params.id);
  
  if (!equipmentItem) {
    notFound();
  }

  const equipmentTickets = tickets.filter((t) => t.equipmentId === equipmentItem.id);
  const team = teams.find(t => t.id === equipmentItem.teamId);
  const technician = technicians.find(t => t.id === equipmentItem.technicianId);

  const isUnderWarranty = isAfter(equipmentItem.warrantyEndDate, new Date());

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title={equipmentItem.name}
        description={`Serial Number: ${equipmentItem.serialNumber}`}
      />
      <main className="flex-1 overflow-auto p-4 md:p-6 grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 grid gap-6">
           <Card>
            <CardHeader>
              <CardTitle>Equipment Details</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <div>
                <Image
                  src={equipmentItem.imageUrl}
                  alt={equipmentItem.name}
                  width={600}
                  height={400}
                  className="rounded-lg object-cover"
                  data-ai-hint={equipmentItem.imageHint}
                />
              </div>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold">Status</p>
                   <Badge
                    variant={equipmentItem.status === 'Active' ? 'default' : 'destructive'}
                    className={equipmentItem.status === 'Active' ? 'bg-green-500/20 text-green-700 border-green-500/30' : ''}
                  >
                    {equipmentItem.status}
                  </Badge>
                </div>
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-muted-foreground">{equipmentItem.location}</p>
                </div>
                 <div>
                  <p className="font-semibold">Assigned Team</p>
                  <p className="text-muted-foreground">{team?.name || 'N/A'}</p>
                </div>
                 <div>
                  <p className="font-semibold">Assigned Technician</p>
                  <p className="text-muted-foreground">{technician?.name || 'N/A'}</p>
                </div>
                <div>
                  <p className="font-semibold">Warranty Information</p>
                  <div className="flex items-center gap-2">
                    {isUnderWarranty ? <ShieldCheck className="w-5 h-5 text-green-500" /> : <ShieldOff className="w-5 h-5 text-red-500" />}
                    <span className={isUnderWarranty ? 'text-green-600' : 'text-red-600'}>
                       {isUnderWarranty ? 'Under Warranty' : 'Warranty Expired'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Expires on {format(equipmentItem.warrantyEndDate, 'PPP')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Maintenance History</CardTitle>
              <CardDescription>
                A log of all maintenance tickets for this equipment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {equipmentTickets.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {equipmentTickets.map(ticket => (
                      <TableRow key={ticket.id}>
                        <TableCell className="font-medium">{ticket.subject}</TableCell>
                        <TableCell>
                          <Badge variant={ticket.status === 'Repaired' ? 'secondary' : 'default'}>{ticket.status}</Badge>
                        </TableCell>
                        <TableCell>{format(ticket.createdAt, 'PP')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  No maintenance history found.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
