"use client";

import { ErrorBoundary } from "@/components/error-boundary";
import OrdersList from "@/components/pages/orders-list";
import PayoutManagement from "@/components/pages/payout-management";
import ReturnsManagement from "@/components/pages/returns-management";
import SuppliersList from "@/components/pages/suppliers-list";
import RevenueChart from "@/components/revenue-chart";
import { SidebarNav } from "@/components/sidebar-nav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  AlertTriangle,
  Bell,
  CreditCard,
  Home,
  Menu,
  ShoppingBag,
  Users,
} from "lucide-react";
import { useState } from "react";

export type DashboardProps = {
  totalRevenue: string;
  percentage: string;
  totalOrders: string;
  completedOrders: string;
  pendingOrders: string;
  returnedOrders: string;
  activeSuppliers: string;
  returnsAndComplaints: string;
  pendingReturns: string;
  approvedReturns: string;
  rejectedReturns: string;
  pendingPayouts: string;
  numberOfSuppliers: string;
  commissionRate: string;
  amtOfNewSuppliers: string;
};

export default function Dashboard({
  totalRevenue,
  percentage,
  totalOrders,
  completedOrders,
  pendingOrders,
  returnedOrders,
  activeSuppliers,
  returnsAndComplaints,
  pendingReturns,
  approvedReturns,
  rejectedReturns,
  pendingPayouts,
  numberOfSuppliers,
  commissionRate,
  amtOfNewSuppliers,
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const sidebarNavItems = [
    {
      title: "Overview",
      href: "#",
      icon: <Home className="h-4 w-4" />,
      onClick: () => setActiveTab("overview"),
      active: activeTab === "overview",
    },
    {
      title: "Suppliers",
      href: "#",
      icon: <Users className="h-4 w-4" />,
      onClick: () => setActiveTab("suppliers"),
      active: activeTab === "suppliers",
    },
    {
      title: "Orders",
      href: "#",
      icon: <ShoppingBag className="h-4 w-4" />,
      onClick: () => setActiveTab("orders"),
      active: activeTab === "orders",
    },
    {
      title: "Returns & Complaints",
      href: "#",
      icon: <AlertTriangle className="h-4 w-4" />,
      onClick: () => setActiveTab("returns"),
      active: activeTab === "returns",
    },
    {
      title: "Payouts",
      href: "#",
      icon: <CreditCard className="h-4 w-4" />,
      onClick: () => setActiveTab("payouts"),
      active: activeTab === "payouts",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-2 md:gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[240px] sm:w-[280px]">
                <nav className="flex flex-col gap-4">
                  <div className="px-2 py-4">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                      Admin Dashboard
                    </h2>
                    <div className="space-y-1">
                      {sidebarNavItems.map((item) => (
                        <Button
                          key={item.title}
                          variant={item.active ? "secondary" : "ghost"}
                          className="w-full justify-start"
                          onClick={item.onClick}
                        >
                          {item.icon}
                          <span className="ml-2">{item.title}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                  <Separator />
                  {/* Removed Back to Website button */}
                </nav>
              </SheetContent>
            </Sheet>
            <div className="hidden md:flex">
              <h1
                className="text-xl font-bold cursor-pointer hover:text-primary transition-colors"
                onClick={() => (window.location.href = "/")}
              >
                Admin Dashboard
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon" className="relative">
                    <Bell className="h-4 w-4" />
                    <span className="sr-only">Notifications</span>
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
                      4
                    </span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>4 unread notifications</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt="User" />
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      <div className="flex flex-1">
        <aside className="hidden w-[240px] flex-col border-r bg-muted/40 md:flex">
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-2 p-4">
              <SidebarNav items={sidebarNavItems} />
            </div>
          </ScrollArea>
          {/* Removed Back to Website button */}
        </aside>
        <main className="flex-1">
          <div className="container py-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold tracking-tight">
                {activeTab === "overview" && "Dashboard Overview"}
                {activeTab === "suppliers" && "Suppliers Management"}
                {activeTab === "orders" && "Orders Management"}
                {activeTab === "returns" && "Returns & Complaints"}
                {activeTab === "payouts" && "Payout Management"}
              </h1>
              <p className="text-muted-foreground">
                {activeTab === "overview" &&
                  "Monitor your business performance and key metrics"}
                {activeTab === "suppliers" &&
                  "Manage your suppliers and their products"}
                {activeTab === "orders" && "Track and manage customer orders"}
                {activeTab === "returns" &&
                  "Handle returns and customer complaints"}
                {activeTab === "payouts" && "Process payments to suppliers"}
              </p>
            </div>

            {activeTab === "overview" && (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Total Revenue Generated
                      </CardTitle>
                      <CardDescription>
                        Commission from all sales
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">₹{totalRevenue}</div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-4 w-4 text-emerald-500"
                        >
                          <path
                            fillRule="evenodd"
                            d="M12.577 4.878a.75.75 0 01.919-.53l4.78 1.281a.75.75 0 01.531.919l-1.281 4.78a.75.75 0 01-1.449-.387l.81-3.022a19.407 19.407 0 00-5.594 5.203.75.75 0 01-1.139.093L7 10.06l-4.72 4.72a.75.75 0 01-1.06-1.061l5.25-5.25a.75.75 0 011.06 0l3.074 3.073a20.923 20.923 0 015.545-4.931l-3.042-.815a.75.75 0 01-.53-.919z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="ml-1">
                          +{percentage}% from last month
                        </span>
                      </div>
                      <div className="mt-4">
                        <Progress value={75} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Total Orders
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{totalOrders}</div>
                      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                        <div className="flex flex-col items-center">
                          <Badge variant="outline" className="mb-1 px-2">
                            {completedOrders}
                          </Badge>
                          <span className="text-muted-foreground">
                            Completed
                          </span>
                        </div>
                        <div className="flex flex-col items-center">
                          <Badge variant="outline" className="mb-1 px-2">
                            {pendingOrders}
                          </Badge>
                          <span className="text-muted-foreground">Pending</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <Badge variant="outline" className="mb-1 px-2">
                            {returnedOrders}
                          </Badge>
                          <span className="text-muted-foreground">
                            Returned
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Active Suppliers
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {activeSuppliers}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-4 w-4 text-emerald-500"
                        >
                          <path
                            fillRule="evenodd"
                            d="M12.577 4.878a.75.75 0 01.919-.53l4.78 1.281a.75.75 0 01.531.919l-1.281 4.78a.75.75 0 01-1.449-.387l.81-3.022a19.407 19.407 0 00-5.594 5.203.75.75 0 01-1.139.093L7 10.06l-4.72 4.72a.75.75 0 01-1.06-1.061l5.25-5.25a.75.75 0 011.06 0l3.074 3.073a20.923 20.923 0 015.545-4.931l-3.042-.815a.75.75 0 01-.53-.919z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="ml-1">
                          {amtOfNewSuppliers} new suppliers this month
                        </span>
                      </div>
                      <div className="mt-4">
                        <Progress value={65} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Return & Complaint Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {returnsAndComplaints}
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                        <div className="flex flex-col items-center">
                          <Badge variant="outline" className="mb-1 px-2">
                            {pendingReturns}
                          </Badge>
                          <span className="text-muted-foreground">Pending</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <Badge variant="outline" className="mb-1 px-2">
                            {approvedReturns}
                          </Badge>
                          <span className="text-muted-foreground">
                            Approved
                          </span>
                        </div>
                        <div className="flex flex-col items-center">
                          <Badge variant="outline" className="mb-1 px-2">
                            {rejectedReturns}
                          </Badge>
                          <span className="text-muted-foreground">
                            Rejected
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Pending Payouts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{pendingPayouts}</div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <span>To {numberOfSuppliers} suppliers</span>
                      </div>
                      <div className="mt-4">
                        <Progress value={40} className="h-2" />
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button variant="outline" size="sm" className="w-full">
                        Process Payouts
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Commission Rate
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{commissionRate}</div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <span>Standard rate for all suppliers</span>
                      </div>
                      <div className="mt-4">
                        <Progress value={100} className="h-2" />
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button variant="outline" size="sm" className="w-full">
                        Adjust Rate
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
                <div className="mt-6">
                  <ErrorBoundary>
                    <RevenueChart />
                  </ErrorBoundary>
                </div>
              </>
            )}

            {activeTab === "suppliers" && <SuppliersList />}
            {activeTab === "orders" && <OrdersList />}
            {activeTab === "returns" && <ReturnsManagement />}
            {activeTab === "payouts" && <PayoutManagement />}
          </div>
        </main>
      </div>
    </div>
  );
}
