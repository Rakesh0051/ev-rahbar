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
  Car,
  Bike
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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

type EVListing = {
  id: string
  name: string
  brand: string
  type: "4-wheeler" | "2-wheeler"
  price: string
  range: string
  status: "approved" | "pending" | "rejected"
  submittedDate: string
  imageUrl: string
}

const initialListings: EVListing[] = [
  {
    id: "1",
    name: "Nexon EV Max",
    brand: "Tata Motors",
    type: "4-wheeler",
    price: "17.74 - 19.94 Lakh",
    range: "437 km",
    status: "approved",
    submittedDate: "Apr 10, 2026",
    imageUrl: "/placeholder.svg?height=60&width=80",
  },
  {
    id: "2",
    name: "ZS EV",
    brand: "MG Motor",
    type: "4-wheeler",
    price: "18.98 - 25.20 Lakh",
    range: "461 km",
    status: "approved",
    submittedDate: "Apr 08, 2026",
    imageUrl: "/placeholder.svg?height=60&width=80",
  },
  {
    id: "3",
    name: "450X",
    brand: "Ather",
    type: "2-wheeler",
    price: "1.39 - 1.55 Lakh",
    range: "146 km",
    status: "approved",
    submittedDate: "Apr 05, 2026",
    imageUrl: "/placeholder.svg?height=60&width=80",
  },
  {
    id: "4",
    name: "Seal",
    brand: "BYD",
    type: "4-wheeler",
    price: "41.00 - 53.00 Lakh",
    range: "510 km",
    status: "pending",
    submittedDate: "Apr 14, 2026",
    imageUrl: "/placeholder.svg?height=60&width=80",
  },
  {
    id: "5",
    name: "Nexon EV Prime",
    brand: "Tata Motors",
    type: "4-wheeler",
    price: "14.49 - 17.49 Lakh",
    range: "312 km",
    status: "pending",
    submittedDate: "Apr 15, 2026",
    imageUrl: "/placeholder.svg?height=60&width=80",
  },
  {
    id: "6",
    name: "Chetak",
    brand: "Bajaj",
    type: "2-wheeler",
    price: "1.15 - 1.35 Lakh",
    range: "108 km",
    status: "rejected",
    submittedDate: "Apr 02, 2026",
    imageUrl: "/placeholder.svg?height=60&width=80",
  },
  {
    id: "7",
    name: "iQube",
    brand: "TVS",
    type: "2-wheeler",
    price: "1.08 - 1.20 Lakh",
    range: "100 km",
    status: "approved",
    submittedDate: "Apr 01, 2026",
    imageUrl: "/placeholder.svg?height=60&width=80",
  },
]

export default function EVListingsPage() {
  const [listings, setListings] = useState<EVListing[]>(initialListings)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedListing, setSelectedListing] = useState<EVListing | null>(null)
  const [dialogAction, setDialogAction] = useState<"approve" | "reject" | "delete" | null>(null)
  const [activeTab, setActiveTab] = useState("all")

  const filteredListings = listings.filter((listing) => {
    const matchesSearch = 
      listing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.brand.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (activeTab === "all") return matchesSearch
    if (activeTab === "pending") return matchesSearch && listing.status === "pending"
    if (activeTab === "approved") return matchesSearch && listing.status === "approved"
    if (activeTab === "rejected") return matchesSearch && listing.status === "rejected"
    return matchesSearch
  })

  const handleAction = () => {
    if (!selectedListing || !dialogAction) return

    if (dialogAction === "delete") {
      setListings(listings.filter((l) => l.id !== selectedListing.id))
    } else {
      setListings(listings.map((l) => 
        l.id === selectedListing.id 
          ? { ...l, status: dialogAction === "approve" ? "approved" : "rejected" }
          : l
      ))
    }

    setSelectedListing(null)
    setDialogAction(null)
  }

  const pendingCount = listings.filter((l) => l.status === "pending").length
  const approvedCount = listings.filter((l) => l.status === "approved").length
  const rejectedCount = listings.filter((l) => l.status === "rejected").length

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">EV Listings</h1>
          <p className="text-muted-foreground">
            Manage electric vehicle listings on the platform
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add New EV
        </Button>
      </div>

      {/* Filters and search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search by name or brand..." 
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
            <TabsList>
              <TabsTrigger value="all" className="gap-2">
                All
                <Badge variant="secondary" className="h-5 px-1.5">
                  {listings.length}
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
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vehicle</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Range</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredListings.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-24 text-center">
                        <p className="text-muted-foreground">No listings found</p>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredListings.map((listing) => (
                      <TableRow key={listing.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-muted">
                              {listing.type === "4-wheeler" ? (
                                <Car className="h-6 w-6 text-muted-foreground" />
                              ) : (
                                <Bike className="h-6 w-6 text-muted-foreground" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{listing.name}</p>
                              <p className="text-sm text-muted-foreground">{listing.brand}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {listing.type === "4-wheeler" ? "4W" : "2W"}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">Rs {listing.price}</TableCell>
                        <TableCell>{listing.range}</TableCell>
                        <TableCell>
                          <Badge 
                            variant="secondary"
                            className={
                              listing.status === "approved" 
                                ? "bg-emerald-500/10 text-emerald-500"
                                : listing.status === "rejected"
                                ? "bg-red-500/10 text-red-500"
                                : "bg-amber-500/10 text-amber-500"
                            }
                          >
                            {listing.status === "approved" && <CheckCircle2 className="mr-1 h-3 w-3" />}
                            {listing.status === "rejected" && <XCircle className="mr-1 h-3 w-3" />}
                            {listing.status === "pending" && <Clock className="mr-1 h-3 w-3" />}
                            {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {listing.submittedDate}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem className="gap-2">
                                <Eye className="h-4 w-4" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem className="gap-2">
                                <Edit className="h-4 w-4" />
                                Edit Listing
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {listing.status === "pending" && (
                                <>
                                  <DropdownMenuItem 
                                    className="gap-2 text-emerald-500"
                                    onClick={() => {
                                      setSelectedListing(listing)
                                      setDialogAction("approve")
                                    }}
                                  >
                                    <CheckCircle2 className="h-4 w-4" />
                                    Approve
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    className="gap-2 text-red-500"
                                    onClick={() => {
                                      setSelectedListing(listing)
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
                                  setSelectedListing(listing)
                                  setDialogAction("delete")
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <Dialog open={!!dialogAction} onOpenChange={() => setDialogAction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {dialogAction === "approve" && "Approve Listing"}
              {dialogAction === "reject" && "Reject Listing"}
              {dialogAction === "delete" && "Delete Listing"}
            </DialogTitle>
            <DialogDescription>
              {dialogAction === "approve" && 
                `Are you sure you want to approve "${selectedListing?.name}"? This will make it visible to all users.`}
              {dialogAction === "reject" && 
                `Are you sure you want to reject "${selectedListing?.name}"? The submitter will be notified.`}
              {dialogAction === "delete" && 
                `Are you sure you want to delete "${selectedListing?.name}"? This action cannot be undone.`}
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
