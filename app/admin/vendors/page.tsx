"use client"

import { useState } from "react"
import { 
  Plus, 
  Search, 
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  ExternalLink
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Vendor = {
  id: string
  companyName: string
  ownerName: string
  email: string
  phone: string
  city: string
  state: string
  website: string
  evBrands: string[]
  status: "approved" | "pending" | "rejected"
  registeredDate: string
  documents: string[]
}

const initialVendors: Vendor[] = [
  {
    id: "1",
    companyName: "Green Motors Pvt Ltd",
    ownerName: "Rajesh Kumar",
    email: "contact@greenmotors.in",
    phone: "+91 98765 43210",
    city: "Mumbai",
    state: "Maharashtra",
    website: "www.greenmotors.in",
    evBrands: ["Tata", "MG", "BYD"],
    status: "pending",
    registeredDate: "Apr 14, 2026",
    documents: ["GST Certificate", "Business License"],
  },
  {
    id: "2",
    companyName: "EcoRide Dealers",
    ownerName: "Priya Sharma",
    email: "info@ecoride.in",
    phone: "+91 87654 32109",
    city: "Delhi",
    state: "Delhi NCR",
    website: "www.ecoride.in",
    evBrands: ["Ather", "Ola", "TVS"],
    status: "pending",
    registeredDate: "Apr 13, 2026",
    documents: ["GST Certificate", "Showroom Registration"],
  },
  {
    id: "3",
    companyName: "Electra Auto",
    ownerName: "Amit Patel",
    email: "sales@electraauto.com",
    phone: "+91 76543 21098",
    city: "Ahmedabad",
    state: "Gujarat",
    website: "www.electraauto.com",
    evBrands: ["Tata", "Mahindra"],
    status: "approved",
    registeredDate: "Apr 08, 2026",
    documents: ["GST Certificate", "Business License", "Dealer Agreement"],
  },
  {
    id: "4",
    companyName: "Future Wheels",
    ownerName: "Sneha Reddy",
    email: "hello@futurewheels.in",
    phone: "+91 65432 10987",
    city: "Hyderabad",
    state: "Telangana",
    website: "www.futurewheels.in",
    evBrands: ["MG", "Hyundai", "Kia"],
    status: "approved",
    registeredDate: "Apr 05, 2026",
    documents: ["GST Certificate", "Business License"],
  },
  {
    id: "5",
    companyName: "Quick EV Sales",
    ownerName: "Vikram Singh",
    email: "contact@quickev.in",
    phone: "+91 54321 09876",
    city: "Jaipur",
    state: "Rajasthan",
    website: "www.quickev.in",
    evBrands: ["Ather", "Bajaj"],
    status: "rejected",
    registeredDate: "Apr 02, 2026",
    documents: ["GST Certificate"],
  },
  {
    id: "6",
    companyName: "Southern EV Hub",
    ownerName: "Karthik Nair",
    email: "info@southernev.in",
    phone: "+91 43210 98765",
    city: "Chennai",
    state: "Tamil Nadu",
    website: "www.southernev.in",
    evBrands: ["Tata", "TVS", "Ola"],
    status: "pending",
    registeredDate: "Apr 15, 2026",
    documents: ["GST Certificate", "Business License", "Showroom Photos"],
  },
]

export default function VendorsPage() {
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [dialogAction, setDialogAction] = useState<"approve" | "reject" | "delete" | "view" | null>(null)
  const [activeTab, setActiveTab] = useState("all")

  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearch = 
      vendor.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.ownerName.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (activeTab === "all") return matchesSearch
    if (activeTab === "pending") return matchesSearch && vendor.status === "pending"
    if (activeTab === "approved") return matchesSearch && vendor.status === "approved"
    if (activeTab === "rejected") return matchesSearch && vendor.status === "rejected"
    return matchesSearch
  })

  const handleAction = () => {
    if (!selectedVendor || !dialogAction || dialogAction === "view") return

    if (dialogAction === "delete") {
      setVendors(vendors.filter((v) => v.id !== selectedVendor.id))
    } else {
      setVendors(vendors.map((v) => 
        v.id === selectedVendor.id 
          ? { ...v, status: dialogAction === "approve" ? "approved" : "rejected" }
          : v
      ))
    }

    setSelectedVendor(null)
    setDialogAction(null)
  }

  const pendingCount = vendors.filter((v) => v.status === "pending").length
  const approvedCount = vendors.filter((v) => v.status === "approved").length
  const rejectedCount = vendors.filter((v) => v.status === "rejected").length

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Vendor Registrations</h1>
          <p className="text-muted-foreground">
            Review and approve vendor applications
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Vendor
        </Button>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search vendors..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all" className="gap-2">
            All
            <Badge variant="secondary" className="h-5 px-1.5">
              {vendors.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="pending" className="gap-2">
            Pending
            <Badge variant="secondary" className="h-5 px-1.5 bg-amber-500/10 text-amber-500">
              {pendingCount}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="approved" className="gap-2">
            Approved
            <Badge variant="secondary" className="h-5 px-1.5 bg-emerald-500/10 text-emerald-500">
              {approvedCount}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="rejected" className="gap-2">
            Rejected
            <Badge variant="secondary" className="h-5 px-1.5 bg-red-500/10 text-red-500">
              {rejectedCount}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVendors.length === 0 ? (
              <div className="col-span-full py-12 text-center">
                <Building2 className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <p className="mt-4 text-muted-foreground">No vendors found</p>
              </div>
            ) : (
              filteredVendors.map((vendor) => (
                <Card key={vendor.id} className="relative overflow-hidden">
                  {/* Status indicator */}
                  <div className={`absolute top-0 left-0 right-0 h-1 ${
                    vendor.status === "approved" 
                      ? "bg-emerald-500"
                      : vendor.status === "rejected"
                      ? "bg-red-500"
                      : "bg-amber-500"
                  }`} />
                  
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{vendor.companyName}</CardTitle>
                          <CardDescription>{vendor.ownerName}</CardDescription>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem 
                            className="gap-2"
                            onClick={() => {
                              setSelectedVendor(vendor)
                              setDialogAction("view")
                            }}
                          >
                            <Eye className="h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Edit className="h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {vendor.status === "pending" && (
                            <>
                              <DropdownMenuItem 
                                className="gap-2 text-emerald-500"
                                onClick={() => {
                                  setSelectedVendor(vendor)
                                  setDialogAction("approve")
                                }}
                              >
                                <CheckCircle2 className="h-4 w-4" />
                                Approve
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="gap-2 text-red-500"
                                onClick={() => {
                                  setSelectedVendor(vendor)
                                  setDialogAction("reject")
                                }}
                              >
                                <XCircle className="h-4 w-4" />
                                Reject
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                            </>
                          )}
                          <DropdownMenuItem 
                            className="gap-2 text-red-500"
                            onClick={() => {
                              setSelectedVendor(vendor)
                              setDialogAction("delete")
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    {/* Location */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{vendor.city}, {vendor.state}</span>
                    </div>
                    
                    {/* Contact */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{vendor.email}</span>
                    </div>
                    
                    {/* EV Brands */}
                    <div className="flex flex-wrap gap-1.5">
                      {vendor.evBrands.map((brand) => (
                        <Badge key={brand} variant="outline" className="text-xs">
                          {brand}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <Badge 
                        variant="secondary"
                        className={
                          vendor.status === "approved" 
                            ? "bg-emerald-500/10 text-emerald-500"
                            : vendor.status === "rejected"
                            ? "bg-red-500/10 text-red-500"
                            : "bg-amber-500/10 text-amber-500"
                        }
                      >
                        {vendor.status === "approved" && <CheckCircle2 className="mr-1 h-3 w-3" />}
                        {vendor.status === "rejected" && <XCircle className="mr-1 h-3 w-3" />}
                        {vendor.status === "pending" && <Clock className="mr-1 h-3 w-3" />}
                        {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {vendor.registeredDate}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* View Details Dialog */}
      <Dialog open={dialogAction === "view"} onOpenChange={() => setDialogAction(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Vendor Details</DialogTitle>
            <DialogDescription>
              Complete information about the vendor
            </DialogDescription>
          </DialogHeader>
          
          {selectedVendor && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Building2 className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{selectedVendor.companyName}</h3>
                  <p className="text-sm text-muted-foreground">{selectedVendor.ownerName}</p>
                </div>
              </div>
              
              <div className="grid gap-3 rounded-lg border border-border p-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{selectedVendor.city}, {selectedVendor.state}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{selectedVendor.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{selectedVendor.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <a 
                    href={`https://${selectedVendor.website}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    {selectedVendor.website}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium mb-2">EV Brands</p>
                <div className="flex flex-wrap gap-2">
                  {selectedVendor.evBrands.map((brand) => (
                    <Badge key={brand} variant="secondary">{brand}</Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium mb-2">Documents</p>
                <div className="flex flex-wrap gap-2">
                  {selectedVendor.documents.map((doc) => (
                    <Badge key={doc} variant="outline" className="gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                      {doc}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogAction(null)}>
              Close
            </Button>
            {selectedVendor?.status === "pending" && (
              <>
                <Button 
                  variant="destructive"
                  onClick={() => setDialogAction("reject")}
                >
                  Reject
                </Button>
                <Button onClick={() => setDialogAction("approve")}>
                  Approve
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog 
        open={dialogAction === "approve" || dialogAction === "reject" || dialogAction === "delete"} 
        onOpenChange={() => setDialogAction(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {dialogAction === "approve" && "Approve Vendor"}
              {dialogAction === "reject" && "Reject Vendor"}
              {dialogAction === "delete" && "Delete Vendor"}
            </DialogTitle>
            <DialogDescription>
              {dialogAction === "approve" && 
                `Are you sure you want to approve "${selectedVendor?.companyName}"? They will be able to list EVs on the platform.`}
              {dialogAction === "reject" && 
                `Are you sure you want to reject "${selectedVendor?.companyName}"? They will be notified via email.`}
              {dialogAction === "delete" && 
                `Are you sure you want to delete "${selectedVendor?.companyName}"? This action cannot be undone.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogAction(null)}>
              Cancel
            </Button>
            <Button 
              variant={dialogAction === "approve" ? "default" : "destructive"}
              onClick={handleAction}
            >
              {dialogAction === "approve" && "Approve"}
              {dialogAction === "reject" && "Reject"}
              {dialogAction === "delete" && "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
