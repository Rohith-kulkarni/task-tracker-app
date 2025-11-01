import * as React from "react";
import { PieChart } from "@mui/x-charts/PieChart";

export default function BasicPie({ pieDetails }) {
  return (
    <PieChart
      series={[{ data: pieDetails }]}
      width={200}
      height={200}
      slotProps={{
        legend: { hidden: false },
      }}
    />
  );
}
