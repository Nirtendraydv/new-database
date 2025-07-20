"use client"

import { usePathname } from "next/navigation"
import { Briefcase, LayoutDashboard, Package, Sparkles, Users, Wrench } from "lucide-react"
import Link from "next/link"
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"

const links = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard />,
  },
  {
    href: "/businesses",
    label: "Businesses",
    icon: <Briefcase />,
  },
  {
    href: "/clients",
    label: "Clients",
    icon: <Users />,
  },
  {
    href: "/services",
    label: "Services",
    icon: <Wrench />,
  },
  {
    href: "/products",
    label: "Products",
    icon: <Package />,
  },
  {
    href: "/tools",
    label: "AI Tools",
    icon: <Sparkles />,
  },
]

export function NavLinks() {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(link.href)}
            tooltip={link.label}
          >
            <Link href={link.href}>
              {link.icon}
              <span>{link.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}
