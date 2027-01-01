import { Link } from 'react-router';
import { Button } from '@/components/ui/button';

export const HomePage = () => {
  const handleIpcSample = async () => {
    const result = await window.ipc.ipcSample();
    if (result) {
      alert(result);
    }
  };

  return (
    <>
      <Button onClick={handleIpcSample}>IPC SAMPLE</Button>

      <ul>
        <li>
          <Link to="/other">OTHER</Link>
        </li>
        <li>
          <Link to="/sample/business-app">BusinessAppPageSample</Link>
        </li>
        <li>
          <Link to="/sample/login">LoginPageSample</Link>
        </li>
        <li>
          <Link to="/sample/my-page">MyPageSample</Link>
        </li>
        <li>
          <Link to="/sample/search">SearchPageSample</Link>
        </li>
      </ul>
    </>
  );
};
