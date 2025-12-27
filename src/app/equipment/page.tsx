'use client';

import { equipment, teams } from '@/lib/data';
import { EquipmentTable } from '@/components/equipment-table';
import { PageHeader } from '@/components/page-header';

export default function EquipmentPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Equipment"
        description="View and manage all equipment in your inventory."
      />
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <EquipmentTable initialEquipment={equipment} teams={teams} />
      </main>
    </div>
  );
}
