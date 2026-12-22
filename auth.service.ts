import crypto from 'crypto';
import { userRepository } from '../repositories/user.repository';
import { AppError } from '../utils/AppError';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/token';
import { emailService } from './email.service';
import { IUser } from '../models/User';

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

function sanitizeUser(user: IUser) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
    bio: user.bio,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
    skillsOffered: user.skillsOffered,
    skillsWanted: user.skillsWanted,
    createdAt: user.createdAt,
  };
}

export class AuthService {
  async register(input: RegisterInput) {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw AppError.conflict('An account with this email already exists.', 'EMAIL_TAKEN');
    }

    const user = await userRepository.create({
      name: input.name,
      email: input.email,
      password: input.password,
    });

    const verificationToken = user.createEmailVerificationToken();
    await user.save({ validateBeforeSave: false });

    await emailService.sendVerificationEmail(user.email, user.name, verificationToken);

    const tokens = await this.issueTokens(user);
    return { user: sanitizeUser(user), ...tokens };
  }

  async login(input: LoginInput) {
    const user = await userRepository.findByEmail(input.email, true);
    if (!user || !(await user.comparePassword(input.password))) {
      throw AppError.unauthorized('Invalid email or password.', 'INVALID_CREDENTIALS');
    }

    const tokens = await this.issueTokens(user);
    return { user: sanitizeUser(user), ...tokens };
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    if (!refreshToken) {
      throw AppError.unauthorized('Refresh token missing.', 'NO_REFRESH_TOKEN');
    }

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw AppError.unauthorized('Invalid or expired refresh token.', 'INVALID_REFRESH_TOKEN');
    }

    const user = await userRepository.findByIdWithRefreshTokens(payload.sub);
    if (!user || !user.refreshTokens.includes(refreshToken)) {
      throw AppError.unauthorized('Refresh token not recognized.', 'REFRESH_TOKEN_REVOKED');
    }

    // Rotate: invalidate the old refresh token and issue a new pair
    await userRepository.removeRefreshToken(user._id, refreshToken);
    return this.issueTokens(user);
  }

  async logout(userId: string, refreshToken: string): Promise<void> {
    if (refreshToken) {
      await userRepository.removeRefreshToken(userId, refreshToken);
    }
  }

  async logoutAll(userId: string): Promise<void> {
    await userRepository.clearRefreshTokens(userId);
  }

  async verifyEmail(rawToken: string): Promise<void> {
    const hashed = crypto.createHash('sha256').update(rawToken).digest('hex');
    const user = await userRepository.findByEmailVerificationToken(hashed);
    if (!user) {
      throw AppError.badRequest('Verification link is invalid or has expired.', 'INVALID_VERIFICATION_TOKEN');
    }
    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save({ validateBeforeSave: false });
  }

  async forgotPassword(email: string): Promise<void> {
    const user = await userRepository.findByEmail(email);
    // Do not reveal whether the account exists
    if (!user) return;

    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });
    await emailService.sendPasswordResetEmail(user.email, user.name, resetToken);
  }

  async resetPassword(rawToken: string, newPassword: string): Promise<void> {
    const hashed = crypto.createHash('sha256').update(rawToken).digest('hex');
    const user = await userRepository.findByPasswordResetToken(hashed);
    if (!user) {
      throw AppError.badRequest('Reset link is invalid or has expired.', 'INVALID_RESET_TOKEN');
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();
    await userRepository.clearRefreshTokens(user._id);
  }

  private async issueTokens(user: IUser): Promise<AuthTokens> {
    const payload = { sub: user._id.toString(), role: user.role };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);
    await userRepository.addRefreshToken(user._id, refreshToken);
    return { accessToken, refreshToken };
  }
}

export const authService = new AuthService();
export { sanitizeUser };
