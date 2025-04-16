"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Download, Eye, MoreHorizontal, Search } from "lucide-react";
import { useEffect, useState } from "react";

const mockOrders = [
  {
    id: "#ORD-7845",
    customer: "Rahul Sharma",
    date: "12 Jun 2023",
    total: "₹2,450",
    status: "Completed",
    supplier: "Acme Electronics",
    items: 3,
  },
];

export default function OrdersList() {
  const [orderSummary, setOrderSummary] = useState({
    totalOrder: 0,
    pendingOrder: 0,
    completedOrder: 0,
    returnedOrder: 0,
  });
  const [orders, setOrders] = useState<
    {
      id: string;
      customer: string;
      date: string;
      total: string;
      status: string;
      supplier: string;
      items: number;
    }[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.supplier.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      order.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = (order: any) => {
    setSelectedOrder(order);
    setShowDetails(true);
  };

  useEffect(() => {
    const fetchOrders = async () => {
      const response = await fetch(`${process.env.HOST_URL}/supplier/orders`, {
         headers : {
          authorization: `Bearer ${process.env.AUTHORIZATION}`,
        },
      });
      const data = await response.json();
      setOrders(data.orders);
      setOrderSummary(data.extra);
    };
    fetchOrders();
  }, []);

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Total Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {orderSummary.totalOrder}
              </div>
              <p className="text-xs text-muted-foreground">+0 from yesterday</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Pending Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {orderSummary.pendingOrder}
              </div>
              <p className="text-xs text-muted-foreground">Needs processing</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Completed Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {orderSummary.completedOrder}
              </div>
              <p className="text-xs text-muted-foreground">
                Successfully delivered
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Returned Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {orderSummary.returnedOrder}
              </div>
              <p className="text-xs text-muted-foreground">Needs processing</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input
              type="search"
              placeholder="Search orders..."
              className="w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline" size="icon">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Orders</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="returned">Returned</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Calendar className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Orders</CardTitle>
            <CardDescription>
              Manage customer orders and track their status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            {order.customer.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        {order.customer}
                      </div>
                    </TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>{order.total}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          order.status === "Completed"
                            ? "default"
                            : order.status === "Pending"
                            ? "outline"
                            : "secondary"
                        }
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{order.supplier}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewDetails(order)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>Update Status</DropdownMenuItem>
                            <DropdownMenuItem>Process Return</DropdownMenuItem>
                            <DropdownMenuItem>
                              Contact Customer
                            </DropdownMenuItem>
                            <DropdownMenuItem>Print Invoice</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Order Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedOrder?.id} - Order Details</DialogTitle>
            <DialogDescription>
              Placed on {selectedOrder?.date} by {selectedOrder?.customer}
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="details" className="mt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Order Details</TabsTrigger>
              <TabsTrigger value="customer">Customer Info</TabsTrigger>
              <TabsTrigger value="payment">Payment</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Order Status</h3>
                  <Badge
                    variant={
                      selectedOrder?.status === "Completed"
                        ? "default"
                        : selectedOrder?.status === "Pending"
                        ? "outline"
                        : "secondary"
                    }
                    className="mt-1"
                  >
                    {selectedOrder?.status}
                  </Badge>
                </div>
                <div>
                  <h3 className="font-semibold">Supplier</h3>
                  <p>{selectedOrder?.supplier}</p>
                </div>
                <div>
                  <h3 className="font-semibold">Items</h3>
                  <p>{selectedOrder?.items} items</p>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="mb-2 font-semibold">Order Items</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Wireless Earbuds</TableCell>
                      <TableCell>1</TableCell>
                      <TableCell>₹1,200</TableCell>
                      <TableCell>₹1,200</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Phone Case</TableCell>
                      <TableCell>2</TableCell>
                      <TableCell>₹350</TableCell>
                      <TableCell>₹700</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Subtotal</TableCell>
                      <TableCell></TableCell>
                      <TableCell></TableCell>
                      <TableCell>₹1,900</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Shipping</TableCell>
                      <TableCell></TableCell>
                      <TableCell></TableCell>
                      <TableCell>₹50</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Total</TableCell>
                      <TableCell></TableCell>
                      <TableCell></TableCell>
                      <TableCell className="font-medium">
                        {selectedOrder?.total}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="customer">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback>
                        {selectedOrder?.customer.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-lg font-semibold">
                        {selectedOrder?.customer}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Customer since Jan 2023
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold">Contact Information</h4>
                      <p>Email: customer@example.com</p>
                      <p>Phone: +91 98765 43210</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Shipping Address</h4>
                      <p>123 Main Street</p>
                      <p>Mumbai, Maharashtra, 400001</p>
                      <p>India</p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold">Order History</h4>
                    <p>Total Orders: 5</p>
                    <p>Total Spent: ₹12,450</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payment">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Payment Method</h4>
                    <p>Credit Card (ending in 4321)</p>
                    <p>Transaction ID: TXN-98765432</p>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold">Payment Breakdown</h4>
                    <Table>
                      <TableBody>
                        <TableRow>
                          <TableCell>Subtotal</TableCell>
                          <TableCell className="text-right">₹1,900</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Shipping</TableCell>
                          <TableCell className="text-right">₹50</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Tax</TableCell>
                          <TableCell className="text-right">₹0</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-semibold">Total</TableCell>
                          <TableCell className="text-right font-semibold">
                            {selectedOrder?.total}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Platform Commission (10%)</TableCell>
                          <TableCell className="text-right">₹190</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Supplier Payout</TableCell>
                          <TableCell className="text-right">₹1,710</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <DialogFooter className="mt-4 flex gap-2">
            <Button variant="outline">Print Invoice</Button>
            <Button>Update Status</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
