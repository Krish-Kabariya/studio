import type { Team, Technician, Equipment, Ticket, TicketStatus } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const teams: Team[] = [
  { id: 'team-1', name: 'Alpha Mechanics' },
  { id: 'team-2', name: 'Bravo Electricals' },
  { id: 'team-3', name: 'Charlie HVAC' },
];

export const technicians: Technician[] = [
  { id: 'tech-1', name: 'John Doe', teamId: 'team-1' },
  { id: 'tech-2', name: 'Jane Smith', teamId: 'team-1' },
  { id: 'tech-3', name: 'Peter Jones', teamId: 'team-2' },
  { id: 'tech-4', name: 'Mary Williams', teamId: 'team-2' },
  { id: 'tech-5', name: 'David Brown', teamId: 'team-3' },
];

export const equipment: Equipment[] = [
  {
    id: 'equip-1',
    name: 'Air Compressor XL-500',
    serialNumber: 'AC-XL500-2023-001',
    warrantyEndDate: new Date('2025-08-15'),
    location: 'Workshop A',
    teamId: 'team-1',
    technicianId: 'tech-1',
    status: 'Active',
    imageUrl: PlaceHolderImages[0].imageUrl,
    imageHint: PlaceHolderImages[0].imageHint,
  },
  {
    id: 'equip-2',
    name: 'CNC Mill Pro',
    serialNumber: 'CNC-PRO-2022-045',
    warrantyEndDate: new Date('2024-11-20'),
    location: 'Fabrication Bay',
    teamId: 'team-1',
    technicianId: 'tech-2',
    status: 'Active',
    imageUrl: PlaceHolderImages[1].imageUrl,
    imageHint: PlaceHolderImages[1].imageHint,
  },
  {
    id: 'equip-3',
    name: 'Heavy-Duty Forklift',
    serialNumber: 'HDF-2021-089',
    warrantyEndDate: new Date('2023-05-10'),
    location: 'Warehouse 1',
    teamId: 'team-2',
    technicianId: 'tech-3',
    status: 'Active',
    imageUrl: PlaceHolderImages[2].imageUrl,
    imageHint: PlaceHolderImages[2].imageHint,
  },
  {
    id: 'equip-4',
    name: 'Diesel Generator D-100',
    serialNumber: 'DG-D100-2023-012',
    warrantyEndDate: new Date('2026-01-30'),
    location: 'Power House',
    teamId: 'team-2',
    technicianId: 'tech-4',
    status: 'Active',
    imageUrl: PlaceHolderImages[3].imageUrl,
    imageHint: PlaceHolderImages[3].imageHint,
  },
  {
    id: 'equip-5',
    name: 'Arc Welder 3000',
    serialNumber: 'AW-3000-2020-115',
    warrantyEndDate: new Date('2023-02-25'),
    location: 'Workshop B',
    teamId: 'team-3',
    technicianId: 'tech-5',
    status: 'Active',
    imageUrl: PlaceHolderImages[4].imageUrl,
    imageHint: PlaceHolderImages[4].imageHint,
  },
];

export const tickets: Ticket[] = [
  {
    id: 'ticket-1',
    subject: 'Compressor pressure drop',
    equipmentId: 'equip-1',
    teamId: 'team-1',
    technicianId: 'tech-1',
    status: 'New',
    isPreventive: false,
    createdAt: new Date('2024-07-20T10:00:00Z'),
  },
  {
    id: 'ticket-2',
    subject: 'CNC machine not calibrating',
    equipmentId: 'equip-2',
    teamId: 'team-1',
    status: 'In Progress',
    technicianId: 'tech-2',
    isPreventive: false,
    createdAt: new Date('2024-07-19T14:30:00Z'),
  },
  {
    id: 'ticket-3',
    subject: 'Forklift hydraulic leak',
    equipmentId: 'equip-3',
    teamId: 'team-2',
    status: 'Repaired',
    technicianId: 'tech-3',
    isPreventive: false,
    createdAt: new Date('2024-07-18T09:00:00Z'),
  },
  {
    id: 'ticket-4',
    subject: 'Quarterly Generator Check',
    equipmentId: 'equip-4',
    teamId: 'team-2',
    status: 'New',
    isPreventive: true,
    scheduledDate: new Date(new Date().getFullYear(), new Date().getMonth(), 15),
    createdAt: new Date('2024-07-01T08:00:00Z'),
  },
  {
    id: 'ticket-5',
    subject: 'Welder overheating issue',
    equipmentId: 'equip-5',
    teamId: 'team-3',
    technicianId: 'tech-5',
    status: 'Scrap',
    isPreventive: false,
    createdAt: new Date('2024-07-15T11:20:00Z'),
  },
  {
    id: 'ticket-6',
    subject: 'Annual Maintenance for CNC',
    equipmentId: 'equip-2',
    teamId: 'team-1',
    status: 'New',
    isPreventive: true,
    scheduledDate: new Date(new Date().getFullYear(), new Date().getMonth(), 25),
    createdAt: new Date('2024-07-02T10:00:00Z'),
  },
  {
    id: 'ticket-7',
    subject: 'Compressor belt replacement',
    equipmentId: 'equip-1',
    teamId: 'team-1',
    technicianId: 'tech-1',
    status: 'In Progress',
    isPreventive: false,
    createdAt: new Date('2024-07-21T11:00:00Z'),
  },
];

// Ensure equipment status is updated for scrapped tickets
tickets.forEach(ticket => {
  if (ticket.status === 'Scrap') {
    const equip = equipment.find(e => e.id === ticket.equipmentId);
    if (equip) {
      equip.status = 'Unusable';
    }
  }
});
