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
  SidebarGroupContent,
  SidebarHeader,
} from '@/components/ui/sidebar';

const SideNavLayoutSideNav = () => {
  return (
    <Sidebar>
      <SidebarHeader>SidebarHeader</SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>SidebarGroupLabel</SidebarGroupLabel>
          <SidebarGroupContent>SidebarGroupContent</SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>SidebarGroupLabel</SidebarGroupLabel>
          <SidebarGroupContent>SidebarGroupContent</SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>SidebarFooter</SidebarFooter>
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
