'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import { useSearchParams } from 'next/navigation';

export default function QRCodeTestPage() {
  const searchParams = useSearchParams();
  const [qrcodeId, setQrcodeId] = useState(searchParams.get('qrcodeId') || '');
  const [userId, setUserId] = useState('');

  const handleConfirm = async () => {
    try {
      const response = await fetch('/api/sign-in/qrcode/confirm', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ qrcodeId, userId }),
      });

      if (!response.ok) {
        throw new Error('确认失败');
      }

      alert('确认成功');
    } catch (error) {
      console.error('Error confirming QR code:', error);
      alert('确认失败');
    }
  };

  return (
    <div className="container flex items-center justify-center min-h-screen py-12">
      <Card className="w-[350px] p-6">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-center">二维码扫码测试</h2>
          <Input
            placeholder="请输入二维码ID"
            value={qrcodeId}
            onChange={(e) => setQrcodeId(e.target.value)}
          />
          <Input
            placeholder="请输入用户ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          <Button
            onClick={handleConfirm}
            variant="outline"
            disabled={!qrcodeId || !userId}
          >
            模拟扫码
          </Button>
          <Button onClick={handleConfirm} disabled={!qrcodeId || !userId}>
            确认登录
          </Button>
        </div>
      </Card>
    </div>
  );
}
