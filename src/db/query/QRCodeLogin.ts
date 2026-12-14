'use server';

import { db } from '..';
import { qrcodeLogin } from '../schema';
import { eq } from 'drizzle-orm';

// 生成二维码登录信息
export async function generateQrcode() {
  const qrcodeId = crypto.randomUUID();
  const expires = Date.now() + 5 * 60 * 1000; // 5分钟有效期

  await db.insert(qrcodeLogin).values({
    qrcodeId,
    expires,
  });

  return { qrcodeId };
}

// 获取二维码状态
export async function getQrcodeStatus(qrcodeId: string) {
  const qrcode = await db
    .select()
    .from(qrcodeLogin)
    .where(eq(qrcodeLogin.qrcodeId, qrcodeId))
    .execute();

  if (qrcode.length === 0) {
    return { status: 'invalid' };
  }

  const qrcodeData = qrcode[0];
  if (qrcodeData.expires < Date.now()) {
    return { status: 'expired' };
  }

  return { status: qrcodeData.status };
}

// 确认二维码登录
export async function confirmQrcodeLogin(qrcodeId: string, userId: string) {
  const qrcode = await db
    .select()
    .from(qrcodeLogin)
    .where(eq(qrcodeLogin.qrcodeId, qrcodeId))
    .execute();

  if (qrcode.length === 0) {
    return { success: false, message: 'Invalid QR code' };
  }

  const qrcodeData = qrcode[0];
  if (qrcodeData.expires < Date.now()) {
    return { success: false, message: 'QR code expired' };
  }

  await db
    .update(qrcodeLogin)
    .set({
      status: 'confirmed',
      userId,
    })
    .where(eq(qrcodeLogin.qrcodeId, qrcodeId));

  return { success: true };
}
