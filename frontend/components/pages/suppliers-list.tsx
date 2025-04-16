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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HOST_URl, headers } from "@/lib/constants";
import { Eye, Filter, MoreHorizontal, Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";

// Mock data for suppliers
const mockSuppliers = [
  {
    id: 1,
    name: "Acme Electronics",
    products: 45,
    totalSales: "₹1,24,500",
    commission: "₹12,450",
    status: "Active",
    returnRate: "2.3%",
    joinDate: "12 Jan 2023",
  },
];

export default function SuppliersList() {
  const [supplierList, setSupplierList] = useState<
    {
      id: string;
      name: string;
      products: string;
      totalSales: string;
      commission: string;
      status: string;
      returnRate: string;
      joinDate: string;
    }[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSupplier, setSelectedSupplier] = useState<{
    id: string;
    name: string;
    products: string;
    totalSales: string;
    commission: string;
    status: string;
    returnRate: string;
    joinDate: string;
  }>();
  const [showDetails, setShowDetails] = useState(false);

  const filteredSuppliers = supplierList.filter((supplier) =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDetails = (supplier: any) => {
    setSelectedSupplier(supplier);
    setShowDetails(true);
  };

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await fetch(`${HOST_URl}/admin/suppliers`, {
          headers,
        });
        const data = await response.json();
        setSupplierList(
          data.suppliers.map((supplier: any) => {
            return {
              id: supplier.id,
              name: supplier.businessName,
              products: "",
              totalSales: supplier.totalSales,
              commission: supplier.totalCommission,
              status: "ACTIVE",
              returnRate: "0",
              joinDate: supplier.createdAt,
            };
          })
        );
      } catch (error) {
        alert(error);
      }
    };
    fetchSuppliers();
  }, []);

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input
              type="search"
              placeholder="Search suppliers..."
              className="w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline" size="icon">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Supplier
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Suppliers</CardTitle>
            <CardDescription>
              Manage your suppliers and their products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Products</TableHead>
                  <TableHead>Total Sales</TableHead>
                  <TableHead>Commission</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Return Rate</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSuppliers.map((supplier) => (
                  <TableRow key={supplier.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            {supplier.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        {supplier.name}
                      </div>
                    </TableCell>
                    <TableCell>{supplier.products}</TableCell>
                    <TableCell>{supplier.totalSales}</TableCell>
                    <TableCell>{supplier.commission}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          supplier.status === "Active" ? "default" : "secondary"
                        }
                      >
                        {supplier.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{supplier.returnRate}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewDetails(supplier)}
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
                            <DropdownMenuItem>Edit Supplier</DropdownMenuItem>
                            <DropdownMenuItem>View Products</DropdownMenuItem>
                            <DropdownMenuItem>View Returns</DropdownMenuItem>
                            <DropdownMenuItem>Manage Payouts</DropdownMenuItem>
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

      {/* Supplier Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              {selectedSupplier?.name} - Supplier Details
            </DialogTitle>
            <DialogDescription>
              Joined on {selectedSupplier?.joinDate}
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="overview" className="mt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="returns">Returns</TabsTrigger>
              <TabsTrigger value="products">Products</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-6 py-4 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Total Sales
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {selectedSupplier?.totalSales}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      From {selectedSupplier?.products} products
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Commission Earned
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {selectedSupplier?.commission}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      10% commission rate
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Return Rate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {selectedSupplier?.returnRate}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Industry average: 3.2%
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Pending Payout
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹8,450</div>
                    <p className="text-xs text-muted-foreground">
                      Due on 15 Jul 2023
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="returns">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Returns & Complaints</CardTitle>
                  <CardDescription>
                    Returns and complaints for this supplier
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Product</TableHead>
                        <TableHead>Return Reason</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>#ORD-7845</TableCell>
                        <TableCell>Wireless Earbuds</TableCell>
                        <TableCell>Faulty Product</TableCell>
                        <TableCell>
                          <Badge>Pending Verification</Badge>
                        </TableCell>
                        <TableCell>15 Jun 2023</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>#ORD-6532</TableCell>
                        <TableCell>Smart Watch</TableCell>
                        <TableCell>Changed Mind</TableCell>
                        <TableCell>
                          <Badge variant="outline">Completed</Badge>
                        </TableCell>
                        <TableCell>10 Jun 2023</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="products">
              <Card>
                <CardHeader>
                  <CardTitle>Products</CardTitle>
                  <CardDescription>
                    Products offered by this supplier
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product Name</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Inventory</TableHead>
                        <TableHead>Sales</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Wireless Earbuds</TableCell>
                        <TableCell>₹1,200</TableCell>
                        <TableCell>45</TableCell>
                        <TableCell>128</TableCell>
                        <TableCell>
                          <Badge variant="default">In Stock</Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Smart Watch</TableCell>
                        <TableCell>₹2,500</TableCell>
                        <TableCell>32</TableCell>
                        <TableCell>87</TableCell>
                        <TableCell>
                          <Badge variant="default">In Stock</Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Bluetooth Speaker</TableCell>
                        <TableCell>₹1,800</TableCell>
                        <TableCell>18</TableCell>
                        <TableCell>56</TableCell>
                        <TableCell>
                          <Badge variant="secondary">Low Stock</Badge>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </>
  );
}
