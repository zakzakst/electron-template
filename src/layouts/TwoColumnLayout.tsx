import { Outlet } from 'react-router';
import { cn } from '@/lib/utils';
import { Header } from '@/components/Header';
import { FloatHomeLink } from '@/components/FloatHomeLink';

const TwoColumnLayoutSubNav = () => {
  return (
    <div className="w-60">
      <p>サブナビゲーション</p>
      <div className="h-[120vh]"></div>
      <p>サブナビゲーション END</p>
    </div>
  );
};

export const TwoColumnLayout = () => {
  return (
    <>
      <Header />
      <div
        className={cn(
          'container mx-auto px-4 grid grid-cols-1',
          'md:grid-cols-[max-content_1fr] md:gap-4',
        )}
      >
        {/* NOTE:
        shadcnのサイトのマークアップを参考に、header-heightを（JSなどで検知する形でなく）固定値で持たせる方法で実装した
        よりシステマチックにするのであれば、下記のようにカスタムプロパティをhtmlやbodyタグに設定するやりかたもある
        [--header-height:calc(var(--spacing)*14)] lg:[--header-height:calc(var(--spacing)*16)]
        */}
        <aside className={cn('h-max py-4', 'md:sticky md:top-16')}>
          <TwoColumnLayoutSubNav />
        </aside>
        <main className="py-4">
          <Outlet />
        </main>
      </div>
      {/* TODO: 開発のページ遷移用。不要になったタイミングで削除する */}
      <FloatHomeLink />
    </>
  );
};
