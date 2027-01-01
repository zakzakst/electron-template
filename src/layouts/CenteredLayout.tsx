import { Outlet } from 'react-router';
import { FloatHomeLink } from '@/components/FloatHomeLink';

export const CenteredLayout = () => {
  return (
    <>
      <main>
        <Outlet />
      </main>
      {/* TODO: 開発のページ遷移用。不要になったタイミングで削除する */}
      <FloatHomeLink />
    </>
  );
};
