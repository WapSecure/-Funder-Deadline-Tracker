export type Funder = {
    id: string;
    name: string;
    focus_area: string;
    deadline_date: string;
    max_award?: number;
    status?: "Open" | "Closed";
  };