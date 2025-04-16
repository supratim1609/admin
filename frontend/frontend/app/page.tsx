"use server";

import Dashboard, { DashboardProps } from "@/components/dashboard";
import axios from "axios";

export default async function Home() {
  const response = await axios.get(`${process.env.HOST_URL}/api/supplier/dashboard`, {
    headers : {
      authorization: `Bearer ${process.env.AUTHORIZATION}`,
    },
    validateStatus: () => true,
  });
  console.log(response.data);
    const {
    supplier,
    stats: {
      noOfActiveSuppliers,
      totalSales,
      totalCommission,
      pendingPayout,
      productCount,
      pendingReturnsCount,
      activeSuppliers,
    },
    recentOrders,
    pendingReturns,
    pendingPayouts,
    returnedOrders,
  } = response.data;

  const data: DashboardProps = {
    totalRevenue: totalSales,
    // This value is not present in database
    percentage: "0",

    // ----
    totalOrders: recentOrders.length,
    completedOrders: recentOrders.filter(
      (order: any) => order.order.status === "DELIVERED"
    ).length,
    pendingOrders: recentOrders.filter(
      (order: any) => order.order.status === "PENDING"
    ).length,
    returnedOrders: returnedOrders.length,

    // ----
    activeSuppliers: activeSuppliers,

    // ----
    returnsAndComplaints: pendingReturns.length,
    pendingReturns: pendingReturnsCount,
    approvedReturns: pendingReturns.filter(
      (returnItem: any) => returnItem.status === "APPROVED"
    ).length,
    rejectedReturns: pendingReturns.filter(
      (returnItem: any) => returnItem.status === "REJECTED"
    ).length,
    // ----
    pendingPayouts: pendingPayout,
    numberOfSuppliers: noOfActiveSuppliers,

    commissionRate: totalCommission,
    // This value is not present in database
    amtOfNewSuppliers: "0",
  };

  return <Dashboard {...data} />;
}
