import { Outlet } from 'react-router';
import { FloatHomeLink } from '@/components/FloatHomeLink';

export const SideNavLayout = () => {
  return (
    <>
      <div>
        <aside>サイドナビゲーション</aside>
        <main>
          <Outlet />
        </main>
      </div>
      {/* TODO: 開発のページ遷移用。不要になったタイミングで削除する */}
      <FloatHomeLink />
    </>
  );
};
