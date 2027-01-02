import { Outlet } from 'react-router';
import { Header } from '@/components/Header';
import { FloatHomeLink } from '@/components/FloatHomeLink';
import {
  SidebarProvider,
  SidebarTrigger,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import { House, Plus } from 'lucide-react';

const SideNavLayoutSideNav = () => {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <House />
              SidebarMenuButton
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>SidebarGroupLabel</SidebarGroupLabel>
          <SidebarGroupAction>
            <Plus />
            <span className="sr-only">Add Project</span>
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <House />
                  SidebarMenuButton
                  <SidebarMenuAction>
                    <Plus />
                  </SidebarMenuAction>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <House />
                  SidebarMenuButton<SidebarMenuBadge>0</SidebarMenuBadge>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <House />
                  SidebarMenuButton
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>SidebarMenuSubItem</SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>SidebarGroupLabel</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <House />
                  SidebarMenuButton
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>SidebarMenuSubItem</SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <House />
              SidebarMenuButton
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export const SideNavLayout = () => {
  return (
    <>
      <SidebarProvider>
        <SideNavLayoutSideNav />
        <div className="w-full">
          <Header />
          <SidebarTrigger className="sticky top-16" />
          <main className="p-4">
            <Outlet />
          </main>
        </div>
      </SidebarProvider>
      {/* TODO: 開発のページ遷移用。不要になったタイミングで削除する */}
      <FloatHomeLink />
    </>
  );
};
