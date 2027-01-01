import { Outlet } from 'react-router';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatHomeLink } from '@/components/FloatHomeLink';

export const DefaultLayout = () => {
  return (
    <>
      <div>
        <Header />
        <main className="container mx-auto p-4">
          <Outlet />
        </main>
        <Footer />
      </div>
      {/* TODO: 開発のページ遷移用。不要になったタイミングで削除する */}
      <FloatHomeLink />
    </>
  );
};
