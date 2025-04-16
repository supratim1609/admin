"use client";

import Dashboard, { DashboardProps } from "@/components/dashboard";
import { headers, HOST_URl } from "@/lib/constants";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState<DashboardProps>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${HOST_URl}/admin/dashboard`, {
          headers,
          validateStatus: () => true,
        });

        const { revenue, orders, supplier, returns, pendingPayouts } =
          response.data;

        const data: DashboardProps = {
          totalRevenue: revenue,
          // This value is not present in database
          percentage: "0",

          // ----
          totalOrders: orders?.total ?? "0",
          completedOrders: (
            parseFloat(orders?.total || "0") -
            parseFloat(returns?.returnCounts || "0")
          ).toString(),
          pendingOrders: supplier?.pendingApprovalCount ?? "0",
          returnedOrders: returns?.returnCounts ?? "0",

          // ----
          activeSuppliers: supplier?.supplierCount ?? "0",

          // ----
          returnsAndComplaints: "0",
          pendingReturns: "0",
          approvedReturns: "0",
          rejectedReturns: "0",
          // ----
          pendingPayouts: pendingPayouts,
          numberOfSuppliers: supplier?.supplierCount ?? "0",

          commissionRate: "0",
          // This value is not present in database
          amtOfNewSuppliers: "0",
        };
        setData(data);
      } catch (error) {
        alert(error);
      }
    };
    fetchData();
  }, []);

  //@ts-ignore
  return <Dashboard {...data} />;
}
