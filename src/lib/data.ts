import type { DashboardData } from '@/lib/types';

// Ini adalah data mock untuk mensimulasikan output dari Code.gs Anda.
// Di aplikasi nyata, ini bisa berasal dari database atau API.
export function getDashboardData(): DashboardData {
  return {
    kpi: {
      lasting: 125,
      puPouring: 98,
      packing: 210,
    },
    inProgress: {
      lasting: [
        { spk: 'SPK-001', article: 'Art-A', deskripsi: 'Safety Shoes Model A', qty: 50 },
        { spk: 'SPK-003', article: 'Art-C', deskripsi: 'Boot High-Ankle', qty: 75 },
      ],
      puPouring: [{ spk: 'SPK-002', article: 'Art-B', deskripsi: 'Safety Shoes Model B', qty: 98 }],
      packing: [
        { spk: 'SPK-004', article: 'Art-D', deskripsi: 'Executive Safety Loafers', qty: 110 },
        { spk: 'SPK-005', article: 'Art-E', deskripsi: 'Standard Work Boot', qty: 100 },
      ],
    },
    queue: {
      lasting: [
        { spk: 'SPK-006', article: 'Art-F', deskripsi: 'Sports Safety Sneaker', qty: 200 },
        { spk: 'SPK-007', article: 'Art-G', deskripsi: 'Heavy-Duty Work Boot', qty: 150 },
      ],
      puPouring: [
        { spk: 'SPK-001', article: 'Art-A', deskripsi: 'Safety Shoes Model A', qty: 50 },
        { spk: 'SPK-003', article: 'Art-C', deskripsi: 'Boot High-Ankle', qty: 75 },
        { spk: 'SPK-008', article: 'Art-H', deskripsi: 'Lightweight Safety Sandal', qty: 120 },
      ],
      packing: [
        { spk: 'SPK-002', article: 'Art-B', deskripsi: 'Safety Shoes Model B', qty: 98 },
        { spk: 'SPK-009', article: 'Art-I', deskripsi: 'Waterproof Work Boot', qty: 80 },
      ],
    },
    downtime: {
      total: 135,
      labels: [
        'Machine A Maintenance',
        'Material Shortage',
        'Operator Break',
        'Machine C Calibration',
        'Power Outage',
      ],
      data: [60, 25, 30, 15, 5],
    },
  };
}
