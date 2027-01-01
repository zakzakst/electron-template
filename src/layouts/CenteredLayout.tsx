import { Outlet } from 'react-router';
import { FloatHomeLink } from '@/components/FloatHomeLink';

export const CenteredLayout = () => {
  return (
    <>
      <main className="grid container mx-auto content-center h-screen">
        <div className="max-h-full overflow-auto p-4">
          <Outlet />
        </div>
      </main>
      {/* TODO: 開発のページ遷移用。不要になったタイミングで削除する */}
      <FloatHomeLink />
    </>
  );
};
