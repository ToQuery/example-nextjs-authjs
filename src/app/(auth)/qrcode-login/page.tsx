import { QRCodeLogin } from '@/components/QRCodeLogin';
import RadialGradient from '@/components/ui/radial-gradient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '二维码登录',
  description: '扫码登录页面',
};

export default function QRCodeLoginPage() {
  return (
    <div className='mx-auto flex h-[calc(100vh-65px)] flex-col items-center justify-center'>
      <div className='mx-auto flex flex-col gap-2 rounded-lg p-8 shadow-lg shadow-black dark:shadow-white'>
        <QRCodeLogin />
      </div>
      <RadialGradient type='ellipse' origin='top' className='dark:invert' />
    </div>
  );
}