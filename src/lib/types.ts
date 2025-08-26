export type WorkOrder = {
  spk: string;
  article: string;
  deskripsi: string;
  qty: number;
  qtyAktual: number;
};

export type DashboardData = {
  kpi: {
    lasting: number;
    puPouring: number;
    packing: number;
  };
  inProgress: {
    lasting: WorkOrder[];
    puPouring: WorkOrder[];
    packing: WorkOrder[];
  };
  queue: {
    lasting: WorkOrder[];
    puPouring: WorkOrder[];
    packing: WorkOrder[];
  };
  downtime: {
    total: number;
    labels: string[];
    data: number[];
  };
};
