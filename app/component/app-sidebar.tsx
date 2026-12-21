import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { UsersRoundCollaboration, ChartPie, MapPin, PackagePen, CircleUserRound,
  ChartArea, ChartCandlestick, GlobeLock, UserShield, Settings
 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"



export function AppSidebar() {
  const main = [
    { title: "Dashboard", url: "/", icon: ChartPie },
    { title: "Demand Request", url: "/profile", icon: MapPin },
    { title: "Transaction", url: "/settings", icon: UsersRoundCollaboration },
    { title: "Depot", url: "/settings", icon: PackagePen },
    { title: "Customer", url: "/settings", icon: CircleUserRound },
  ]

  const reports = [
    { title: "Allocation Reports", url: "/", icon: ChartArea},
    { title: "Dispense Reports", url: "/profile", icon: ChartCandlestick },
    { title: "Audit Trail", url: "/settings", icon: GlobeLock }
  ]

  const accounts = [
    { title: "Profile", url: "/", icon: UserShield},
    { title: "Settings", url: "/profile", icon: Settings }
  ]



  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="secondary">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem className="flex justify-center mb-3">
                  <Image
                    src="/xbox-svgrepo-com.svg"
                    alt="Vercel logo"
                    width={40}
                    height={40}
                  />
              </SidebarMenuItem>
              <SidebarMenuItem className="space-y-1">
                <p className="tertiary-text text-xs text-center font-bold tracking-widest group-data-[collapsible=icon]:hidden">
                  FDAS - Regional Officer
                </p>
                <p className="text-[0.6rem] text-center group-data-[collapsible=icon]:hidden">
                  Regional officer panel - Abuja
                </p>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarHeader>
      <SidebarContent className="secondary">



        <SidebarGroup>
          <SidebarGroupContent className="mb-5">
            <SidebarGroupLabel className="text-xs">Main</SidebarGroupLabel>
            <SidebarMenu>
              {main.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    className={item.title === "Dashboard" ? "bg-green-600 text-white hover:bg-green-700 cursor-pointer" : ""}
                  >
                    <div href={item.url} className="flex items-center gap-3">
                      <item.icon />
                      <span>{item.title}</span>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent className="mb-5">
            <SidebarGroupLabel>Reports</SidebarGroupLabel>
            <SidebarMenu>
              {reports.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton tooltip={item.title}>
                    <div href={item.url} className="flex items-center gap-3 cursor-pointer">
                      <item.icon />
                      <span>{item.title}</span>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent className="mb-5">
            <SidebarGroupLabel>Accounts</SidebarGroupLabel>
            <SidebarMenu>
              {accounts.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton tooltip={item.title}>
                    <div href={item.url} className="flex items-center gap-3 cursor-pointer">
                      <item.icon />
                      <span>{item.title}</span>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>


      </SidebarContent>
        <SidebarFooter className="secondary">
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <p className="text-xs text-center tracking-widest group-data-[collapsible=icon]:hidden">
                    FDAS v1.4.2
                  </p>
                  <p className="text-xs tertiary-text font-bold tracking-widest text-center group-data-[collapsible=icon]:hidden">
                    &copy; govt of Nigeria
                  </p>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarFooter>
    </Sidebar>
  )
}