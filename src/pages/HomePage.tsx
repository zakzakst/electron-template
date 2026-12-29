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

      <div>
        <Link to="/other">OTHER</Link>
      </div>
    </>
  );
};
