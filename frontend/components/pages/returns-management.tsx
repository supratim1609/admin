"use client";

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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { headers, HOST_URl } from "@/lib/constants";
import axios from "axios";
import {
  CheckCircle,
  Eye,
  MoreHorizontal,
  Search,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";

// Mock data for returns
const returns = [
  {
    id: "#RET-1234",
    orderId: "#ORD-7845",
    customer: "Rahul Sharma",
    date: "15 Jun 2023",
    reason: "Faulty Product",
    status: "Pending Verification",
    supplier: "Acme Electronics",
    product: "Wireless Earbuds",
  },
];

// Mock data for complaints
const complaints = [
  {
    id: "#COMP-567",
    orderId: "#ORD-7845",
    customer: "Rahul Sharma",
    date: "15 Jun 2023",
    issue: "Product not working as described",
    status: "Open",
    supplier: "Acme Electronics",
    product: "Wireless Earbuds",
  },
];

export default function ReturnsManagement() {
  const [returns, setReturns] = useState<
    {
      id: string;
      orderId: string;
      customer: string;
      date: string;
      reason: string;
      status: string;
      supplier: string;
      product: string;
    }[]
  >([]);
  // Complaints aren't store in DB yet
  const [complaints, setComplaints] = useState<
    {
      id: string;
      orderId: string;
      customer: string;
      date: string;
      issue: string;
      status: string;
      supplier: string;
      product: string;
    }[]
  >([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [activeTab, setActiveTab] = useState("returns");

  const filteredReturns = returns.filter((returnItem) => {
    const matchesSearch =
      returnItem.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      returnItem.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      returnItem.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      returnItem.product.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      returnItem.status.toLowerCase().includes(statusFilter.toLowerCase());

    return matchesSearch && matchesStatus;
  });

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch =
      complaint.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.product.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      complaint.status.toLowerCase().includes(statusFilter.toLowerCase());

    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = (returnItem: any) => {
    setSelectedReturn(returnItem);
    setShowDetails(true);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const returnsData = await axios.get(`${HOST_URl}/admin/returns`, {
          headers,
        });
        setReturns(returnsData.data.returns);
      } catch (error) {
        alert(error);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input
              type="search"
              placeholder={`Search ${activeTab}...`}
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
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="returns" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="returns">Returns</TabsTrigger>
            <TabsTrigger value="complaints">Complaints</TabsTrigger>
          </TabsList>

          <TabsContent value="returns">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Returns Management</CardTitle>
                <CardDescription>
                  Process and track customer returns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Return ID</TableHead>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReturns.map((returnItem) => (
                      <TableRow key={returnItem.id}>
                        <TableCell className="font-medium">
                          {returnItem.id}
                        </TableCell>
                        <TableCell>{returnItem.orderId}</TableCell>
                        <TableCell>{returnItem.customer}</TableCell>
                        <TableCell>{returnItem.product}</TableCell>
                        <TableCell>{returnItem.reason}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              returnItem.status.includes("Pending")
                                ? "outline"
                                : returnItem.status === "Approved"
                                ? "default"
                                : returnItem.status === "Completed"
                                ? "secondary"
                                : "destructive"
                            }
                          >
                            {returnItem.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleViewDetails(returnItem)}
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
                                <DropdownMenuItem>
                                  Approve Return
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  Reject Return
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  Mark as Completed
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  Contact Customer
                                </DropdownMenuItem>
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
          </TabsContent>

          <TabsContent value="complaints">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Complaints Management</CardTitle>
                <CardDescription>
                  Handle and resolve customer complaints
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Complaint ID</TableHead>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Issue</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredComplaints.map((complaint) => (
                      <TableRow key={complaint.id}>
                        <TableCell className="font-medium">
                          {complaint.id}
                        </TableCell>
                        <TableCell>{complaint.orderId}</TableCell>
                        <TableCell>{complaint.customer}</TableCell>
                        <TableCell>{complaint.product}</TableCell>
                        <TableCell>{complaint.issue}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              complaint.status === "Open"
                                ? "outline"
                                : complaint.status === "In Progress"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {complaint.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon">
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
                                <DropdownMenuItem>
                                  Mark In Progress
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  Resolve Complaint
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  Contact Customer
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  Contact Supplier
                                </DropdownMenuItem>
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
          </TabsContent>
        </Tabs>
      </div>

      {/* Return Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedReturn?.id} - Return Details</DialogTitle>
            <DialogDescription>
              Initiated on {selectedReturn?.date} by {selectedReturn?.customer}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 py-4 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold">Return Information</h3>
              <p>Order ID: {selectedReturn?.orderId}</p>
              <p>Product: {selectedReturn?.product}</p>
              <p>Reason: {selectedReturn?.reason}</p>
              <p>
                Status: <Badge>{selectedReturn?.status}</Badge>
              </p>
              <p>Supplier: {selectedReturn?.supplier}</p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Customer Information</h3>
              <p>Name: {selectedReturn?.customer}</p>
              <p>Email: customer@example.com</p>
              <p>Phone: +91 98765 43210</p>
              <p>Address: 123 Main Street, Mumbai, Maharashtra, 400001</p>
            </div>
          </div>

          <div className="mt-2">
            <h3 className="mb-2 font-semibold">Return Process</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>Return requested on {selectedReturn?.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>Return shipping initiated on {selectedReturn?.date}</span>
              </div>
              <div className="flex items-center gap-2">
                {selectedReturn?.status === "Pending Verification" ? (
                  <div className="h-5 w-5 rounded-full border-2 border-dashed border-gray-300 animate-spin" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
                <span>Product verification by supplier</span>
              </div>
              <div className="flex items-center gap-2">
                {selectedReturn?.status === "Pending Verification" ||
                selectedReturn?.status === "Approved" ? (
                  <div className="h-5 w-5 rounded-full border-2 border-gray-300" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
                <span>Refund processing</span>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-4 flex gap-2">
            {selectedReturn?.status === "Pending Verification" && (
              <>
                <Button variant="outline" className="gap-2">
                  <XCircle className="h-4 w-4" />
                  Reject Return
                </Button>
                <Button className="gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Approve Return
                </Button>
              </>
            )}
            {selectedReturn?.status === "Approved" && (
              <Button className="gap-2">
                <CheckCircle className="h-4 w-4" />
                Mark as Completed
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
