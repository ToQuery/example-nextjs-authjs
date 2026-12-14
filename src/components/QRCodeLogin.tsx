'use client';

import { useEffect, useState } from 'react';
import { signIn } from 'next-auth/react';
import QRCode from 'qrcode';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from './ui/card';
import { generateQrcode, getQrcodeStatus } from '@/actions/auth/qrcode';

export function QRCodeLogin() {
  const [qrcodeId, setQrcodeId] = useState<string | null>(null);
  const [qrcodeUrl, setQrcodeUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('pending');

  useEffect(() => {
    const initQrcode = async () => {
      try {
        const { qrcodeId } = await generateQrcode();
        setQrcodeId(qrcodeId);
        const url = await QRCode.toDataURL(qrcodeId);
        setQrcodeUrl(url);
      } catch (error) {
        console.error('Failed to generate QR code:', error);
      }
    };

    initQrcode();
  }, []);

  useEffect(() => {
    if (!qrcodeId) return;

    const checkStatus = async () => {
      try {
        const { status: newStatus } = await getQrcodeStatus(qrcodeId);
        setStatus(newStatus);

        if (newStatus === 'confirmed') {
          await signIn('qrcode', { qrcodeId, callbackUrl: '/profile' });
        }
      } catch (error) {
        console.error('Failed to check QR code status:', error);
      }
    };

    const timer = setInterval(checkStatus, 2000);
    return () => clearInterval(timer);
  }, [qrcodeId]);

  return (
    <Card className='w-[350px] p-6'>
      <div className='flex flex-col items-center gap-4'>
        <h2 className='text-2xl font-semibold'>扫码登录</h2>
        <Link
          target='_blank'
          href={
            `/sign-in/qrcode-test` + (qrcodeId ? `?qrcodeId=${qrcodeId}` : '')
          }
          className='cursor-pointer text-blue-500 hover:underline'
        >
          模拟扫码登录
        </Link>
        {qrcodeUrl && (
          <Image src={qrcodeUrl} width={200} height={200} alt='Login QR Code' />
        )}
        <p className='text-sm text-gray-500'>
          {status === 'pending' && '请使用手机扫描二维码登录'}
          {status === 'expired' && '二维码已过期，请刷新页面重试'}
          {status === 'confirmed' && '登录成功，正在跳转...'}
        </p>
      </div>
    </Card>
  );
}
