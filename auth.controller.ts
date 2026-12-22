import { Response } from 'express';
import { env } from '../config/env';
import { authService } from '../services/auth.service';
import { catchAsync } from '../utils/catchAsync';
import { AuthRequest } from '../middlewares/authenticate';

const REFRESH_COOKIE = 'refreshToken';

function setRefreshCookie(res: Response, token: string): void {
  res.cookie(REFRESH_COOKIE, token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'strict',
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: '/api/v1/auth',
  });
}

export const register = catchAsync(async (req: AuthRequest, res: Response) => {
  const { user, accessToken, refreshToken } = await authService.register(req.body);
  setRefreshCookie(res, refreshToken);
  res.status(201).json({ success: true, message: 'Account created.', data: { user, accessToken } });
});

export const login = catchAsync(async (req: AuthRequest, res: Response) => {
  const { user, accessToken, refreshToken } = await authService.login(req.body);
  setRefreshCookie(res, refreshToken);
  res.status(200).json({ success: true, message: 'Logged in.', data: { user, accessToken } });
});

export const refresh = catchAsync(async (req: AuthRequest, res: Response) => {
  const token = req.cookies?.[REFRESH_COOKIE];
  const { accessToken, refreshToken } = await authService.refresh(token);
  setRefreshCookie(res, refreshToken);
  res.status(200).json({ success: true, data: { accessToken } });
});

export const logout = catchAsync(async (req: AuthRequest, res: Response) => {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (req.user && token) {
    await authService.logout(req.user.id, token);
  }
  res.clearCookie(REFRESH_COOKIE, { path: '/api/v1/auth' });
  res.status(200).json({ success: true, message: 'Logged out.' });
});

export const verifyEmail = catchAsync(async (req: AuthRequest, res: Response) => {
  await authService.verifyEmail(req.body.token);
  res.status(200).json({ success: true, message: 'Email verified.' });
});

export const forgotPassword = catchAsync(async (req: AuthRequest, res: Response) => {
  await authService.forgotPassword(req.body.email);
  res.status(200).json({
    success: true,
    message: 'If an account exists for that email, a reset link has been sent.',
  });
});

export const resetPassword = catchAsync(async (req: AuthRequest, res: Response) => {
  await authService.resetPassword(req.body.token, req.body.password);
  res.status(200).json({ success: true, message: 'Password updated. Please log in again.' });
});

export const me = catchAsync(async (req: AuthRequest, res: Response) => {
  res.status(200).json({ success: true, data: { userId: req.user?.id, role: req.user?.role } });
});
