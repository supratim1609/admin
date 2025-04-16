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
import {
  CreditCard,
  Download,
  Eye,
  MoreHorizontal,
  Search,
} from "lucide-react";
import { useEffect, useState } from "react";

// Mock data for payouts
const payouts = [
  {
    id: "#PAY-1234",
    supplier: "Acme Electronics",
    amount: "₹12,450",
    status: "Pending",
    dueDate: "20 Jul 2023",
    salesPeriod: "01 Jun - 15 Jun 2023",
    orders: 45,
    returns: 2,
  },
];

export default function PayoutManagement() {
  const [payouts, setPayouts] = useState<
    {
      id: string;
      supplier: string;
      amount: string;
      status: string;
      dueDate: string;
      salesPeriod: string;
      orders: string;
      returns: string;
    }[]
  >([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedPayout, setSelectedPayout] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const filteredPayouts = payouts.filter((payout) => {
    const matchesSearch =
      payout.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payout.supplier.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      payout.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = (payout: any) => {
    setSelectedPayout(payout);
    setShowDetails(true);
  };

  const totalPending = payouts
    .filter(
      (payout) => payout.status === "Pending" || payout.status === "Delayed"
    )
    .reduce(
      (sum, payout) =>
        sum + Number.parseInt(payout.amount.replace(/[^\d]/g, "")),
      0
    );

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(`${process.env.HOST_URL}/supplier/payouts`, {
        headers : {
          authorization: `Bearer ${process.env.AUTHORIZATION}`,
        },
      });
      const data = await response.json();
      setPayouts(data.payouts);
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Total Pending Payouts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ₹{(totalPending / 100).toLocaleString("en-IN")}
              </div>
              <p className="text-xs text-muted-foreground">
                Due to{" "}
                {
                  payouts.filter(
                    (p) => p.status === "Pending" || p.status === "Delayed"
                  ).length
                }{" "}
                suppliers
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Next Payout Date
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15 Jul 2023</div>
              <p className="text-xs text-muted-foreground">
                For sales period 01 Jun - 15 Jun
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Delayed Payouts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹17,830</div>
              <p className="text-xs text-muted-foreground">To 1 supplier</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input
              type="search"
              placeholder="Search payouts..."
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
                <SelectItem value="all">All Payouts</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="delayed">Delayed</SelectItem>
              </SelectContent>
            </Select>
            <Button>Process All Pending</Button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Payout Management</CardTitle>
            <CardDescription>
              Track and process payments to suppliers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payout ID</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayouts.map((payout) => (
                  <TableRow key={payout.id}>
                    <TableCell className="font-medium">{payout.id}</TableCell>
                    <TableCell>{payout.supplier}</TableCell>
                    <TableCell>{payout.amount}</TableCell>
                    <TableCell>{payout.dueDate}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          payout.status === "Paid"
                            ? "default"
                            : payout.status === "Pending"
                            ? "outline"
                            : "destructive"
                        }
                      >
                        {payout.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{payout.orders}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewDetails(payout)}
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
                            {payout.status !== "Paid" && (
                              <DropdownMenuItem>
                                Process Payout
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem>View Statement</DropdownMenuItem>
                            <DropdownMenuItem>
                              Download Invoice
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
      </div>

      {/* Payout Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedPayout?.id} - Payout Details</DialogTitle>
            <DialogDescription>
              For {selectedPayout?.supplier} - Sales period:{" "}
              {selectedPayout?.salesPeriod}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 py-4 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Payout Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {selectedPayout?.amount}
                </div>
                <p className="text-xs text-muted-foreground">
                  Due on {selectedPayout?.dueDate}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      selectedPayout?.status === "Paid"
                        ? "default"
                        : selectedPayout?.status === "Pending"
                        ? "outline"
                        : "destructive"
                    }
                    className="text-lg"
                  >
                    {selectedPayout?.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-2">
            <h3 className="mb-2 font-semibold">Payout Breakdown</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    Total Sales ({selectedPayout?.orders} orders)
                  </TableCell>
                  <TableCell>
                    ₹
                    {(Number.parseInt(
                      selectedPayout?.amount.replace(/[^\d]/g, "")
                    ) /
                      90) *
                      100}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Platform Commission (10%)</TableCell>
                  <TableCell>
                    -₹
                    {Number.parseInt(
                      selectedPayout?.amount.replace(/[^\d]/g, "")
                    ) / 9}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    Return Deductions ({selectedPayout?.returns} returns)
                  </TableCell>
                  <TableCell>-₹{selectedPayout?.returns * 200}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">
                    Final Payout Amount
                  </TableCell>
                  <TableCell className="font-medium">
                    {selectedPayout?.amount}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          <DialogFooter className="mt-4 flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Download Statement
            </Button>
            {selectedPayout?.status !== "Paid" && (
              <Button className="gap-2">
                <CreditCard className="h-4 w-4" />
                Process Payout
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
