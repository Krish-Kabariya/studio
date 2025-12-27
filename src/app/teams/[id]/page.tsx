import { PageHeader } from '@/components/page-header';
import { teams, technicians } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
  };

export default function TeamDetailPage({ params }: { params: { id: string } }) {
  const team = teams.find((t) => t.id === params.id);

  if (!team) {
    notFound();
  }

  const teamTechnicians = technicians.filter((t) => t.teamId === team.id);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title={team.name}
        description={`Manage members and view details for the ${team.name} team.`}
      >
        <Button variant="outline" asChild>
          <Link href="/teams">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Teams
          </Link>
        </Button>
      </PageHeader>
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
            <CardDescription>
              The following technicians are members of this team.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {teamTechnicians.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Technician</TableHead>
                    <TableHead>Assigned Tickets (Coming Soon)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teamTechnicians.map((technician) => (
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
                      <TableCell className="text-muted-foreground">
                        -
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                No technicians found for this team.
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
