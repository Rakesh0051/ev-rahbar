import { 
  Car, 
  Users, 
  TrendingUp, 
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const stats = [
  {
    label: "Total EVs",
    value: "156",
    change: "+12",
    trend: "up",
    icon: Car,
    description: "Active listings",
  },
  {
    label: "Pending Vendors",
    value: "5",
    change: "+2",
    trend: "up",
    icon: Users,
    description: "Awaiting approval",
  },
  {
    label: "Page Views",
    value: "24.5K",
    change: "+18%",
    trend: "up",
    icon: Eye,
    description: "This month",
  },
  {
    label: "Conversions",
    value: "342",
    change: "-3%",
    trend: "down",
    icon: TrendingUp,
    description: "Dealer inquiries",
  },
]

const recentActivity = [
  {
    type: "listing",
    action: "New EV added",
    title: "Tata Nexon EV Max",
    time: "2 hours ago",
    status: "pending",
  },
  {
    type: "vendor",
    action: "Vendor registered",
    title: "Green Motors Pvt Ltd",
    time: "4 hours ago",
    status: "pending",
  },
  {
    type: "listing",
    action: "Listing approved",
    title: "MG ZS EV",
    time: "6 hours ago",
    status: "approved",
  },
  {
    type: "vendor",
    action: "Vendor rejected",
    title: "Quick EV Sales",
    time: "1 day ago",
    status: "rejected",
  },
  {
    type: "listing",
    action: "Listing updated",
    title: "Ather 450X",
    time: "1 day ago",
    status: "approved",
  },
]

const pendingItems = [
  {
    type: "EV Listing",
    title: "Tata Nexon EV Max",
    submittedBy: "Tata Motors",
    date: "Apr 15, 2026",
    href: "/admin/listings",
  },
  {
    type: "Vendor",
    title: "Green Motors Pvt Ltd",
    submittedBy: "contact@greenmotors.in",
    date: "Apr 14, 2026",
    href: "/admin/vendors",
  },
  {
    type: "EV Listing",
    title: "BYD Seal",
    submittedBy: "BYD Pakistan",
    date: "Apr 14, 2026",
    href: "/admin/listings",
  },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your EV Advisor platform
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                }`}>
                  {stat.change}
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Content grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions on the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 pb-4 last:pb-0 last:border-0 border-b border-border"
                >
                  <div className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-full ${
                    item.status === "approved" 
                      ? "bg-emerald-500/10 text-emerald-500"
                      : item.status === "rejected"
                      ? "bg-red-500/10 text-red-500"
                      : "bg-amber-500/10 text-amber-500"
                  }`}>
                    {item.status === "approved" ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : item.status === "rejected" ? (
                      <XCircle className="h-4 w-4" />
                    ) : (
                      <Clock className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.action}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending approvals */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Pending Approvals</CardTitle>
                <CardDescription>Items requiring your attention</CardDescription>
              </div>
              <Badge variant="secondary" className="gap-1">
                <AlertCircle className="h-3 w-3" />
                {pendingItems.length} pending
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="flex items-center gap-4 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                    {item.type === "EV Listing" ? (
                      <Car className="h-5 w-5 text-amber-500" />
                    ) : (
                      <Users className="h-5 w-5 text-amber-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {item.submittedBy}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1">
                      {item.type}
                    </Badge>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
