import { Routes, Route } from 'react-router';
import { DefaultLayout } from './layouts/DefaultLayout';
import { SideNavLayout } from './layouts/SideNavLayout';
import { CenteredLayout } from './layouts/CenteredLayout';
import { TwoColumnLayout } from './layouts/TwoColumnLayout';
import { HomePage } from './pages/HomePage';
import { OtherPage } from './pages/OtherPage';
import { BusinessAppPageSample } from './pages/sample/BusinessAppPageSample';
import { LoginPageSample } from './pages/sample/LoginPageSample';
import { MyPageSample } from './pages/sample/MyPageSample';
import { SearchPageSample } from './pages/sample/SearchPageSample';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DefaultLayout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<OtherPage title="その他" />} />
      </Route>
      <Route path="/sample/business-app" element={<SideNavLayout />}>
        <Route index element={<BusinessAppPageSample />} />
      </Route>
      <Route path="/sample/login" element={<CenteredLayout />}>
        <Route index element={<LoginPageSample />} />
      </Route>
      <Route path="/sample/my-page" element={<TwoColumnLayout />}>
        <Route index element={<MyPageSample />} />
      </Route>
      <Route path="/sample/search" element={<DefaultLayout />}>
        <Route index element={<SearchPageSample />} />
      </Route>
    </Routes>
  );
}
