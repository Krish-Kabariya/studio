export type TicketStatus = 'New' | 'In Progress' | 'Repaired' | 'Scrap';

export type Team = {
  id: string;
  name: string;
};

export type Technician = {
  id: string;
  name: string;
  teamId: string;
};

export type Equipment = {
  id: string;
  name: string;
  serialNumber: string;
  warrantyEndDate: Date;
  location: string;
  teamId: string;
  technicianId: string;
  status: 'Active' | 'Unusable';
  imageUrl: string;
  imageHint: string;
};

export type Ticket = {
  id: string;
  subject: string;
  equipmentId: string;
  teamId: string;
  technicianId?: string;
  status: TicketStatus;
  isPreventive: boolean;
  scheduledDate?: Date;
  createdAt: Date;
};
