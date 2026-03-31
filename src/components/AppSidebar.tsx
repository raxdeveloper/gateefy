import {
  LayoutDashboard,
  Users,
  UserPlus,
  Monitor,
  ClipboardList,
  BarChart3,
  Settings,
  UsersRound,
  Shield,
  ShieldCheck,
  Building2,
  IdCard,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useCompany } from "@/contexts/CompanyContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const mainItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Visitors", url: "/visitors", icon: Users },
  { title: "Pre-Approve", url: "/pre-approve", icon: UserPlus },
  { title: "Employee Panel", url: "/employee", icon: ClipboardList },
  { title: "Staff", url: "/staff", icon: UsersRound },
  { title: "Guards", url: "/guards", icon: ShieldCheck },
];

const otherItems = [
  { title: "Badge Designer", url: "/badge-designer", icon: IdCard },
  { title: "Kiosk Mode", url: "/kiosk", icon: Monitor },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { companyName, logoUrl } = useCompany();

  const renderLogo = () => {
    if (logoUrl) {
      return (
        <div className="h-8 w-8 rounded-lg overflow-hidden flex items-center justify-center bg-sidebar-accent">
          <img src={logoUrl} alt={companyName} className="h-full w-full object-contain" />
        </div>
      );
    }
    return (
      <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
        <Building2 className="h-4 w-4 text-white" />
      </div>
    );
  };

  const renderItems = (items: typeof mainItems) =>
    items.map((item) => (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton asChild>
          <NavLink
            to={item.url}
            end={item.url === "/"}
            className="hover:bg-sidebar-accent/60 rounded-lg transition-colors text-sidebar-foreground"
            activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
          >
            <item.icon className="mr-2 h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.title}</span>}
          </NavLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ));

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            {renderLogo()}
            <div>
              <span className="text-sm font-bold text-sidebar-primary tracking-tight">{companyName}</span>
              <p className="text-[10px] text-sidebar-foreground/50 leading-tight">Admin Portal</p>
            </div>
          </div>
        )}
        {collapsed && <div className="mx-auto">{renderLogo()}</div>}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] uppercase tracking-widest text-sidebar-foreground/50 font-medium">
            Main
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(mainItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] uppercase tracking-widest text-sidebar-foreground/50 font-medium">
            Tools
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(otherItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-3">
        {!collapsed && (
          <div className="rounded-lg bg-indigo-600/10 border border-indigo-500/20 p-3">
            <p className="text-[11px] font-semibold text-indigo-400">Linq Business</p>
            <p className="text-[10px] text-sidebar-foreground/50 mt-0.5">VMS Platform v1.0</p>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
