// - mainカラムスクロール
// - asideカラム固定
// aside左側、main右側で作る ※asideにマイページのアイコンとか

import { Outlet } from 'react-router';
import { FloatHomeLink } from '@/components/FloatHomeLink';

export const TwoColumnLayout = () => {
  return (
    <>
      <div>
        <aside>左カラム</aside>
        <main>
          <Outlet />
        </main>
      </div>
      {/* TODO: 開発のページ遷移用。不要になったタイミングで削除する */}
      <FloatHomeLink />
    </>
  );
};
