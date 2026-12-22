import { Types } from 'mongoose';
import { IUser, User } from '../models/User';

export class UserRepository {
  findByEmail(email: string, withPassword = false) {
    const query = User.findOne({ email: email.toLowerCase() });
    return withPassword ? query.select('+password') : query;
  }

  findById(id: string | Types.ObjectId) {
    return User.findById(id);
  }

  findByIdWithRefreshTokens(id: string | Types.ObjectId) {
    return User.findById(id).select('+refreshTokens');
  }

  findByEmailVerificationToken(hashedToken: string) {
    return User.findOne({
      emailVerificationToken: hashedToken,
      emailVerificationExpires: { $gt: new Date() },
    }).select('+emailVerificationToken +emailVerificationExpires');
  }

  findByPasswordResetToken(hashedToken: string) {
    return User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: new Date() },
    }).select('+passwordResetToken +passwordResetExpires +password');
  }

  create(data: Partial<IUser>) {
    return User.create(data);
  }

  async addRefreshToken(userId: string | Types.ObjectId, token: string): Promise<void> {
    await User.findByIdAndUpdate(userId, { $push: { refreshTokens: token } });
  }

  async removeRefreshToken(userId: string | Types.ObjectId, token: string): Promise<void> {
    await User.findByIdAndUpdate(userId, { $pull: { refreshTokens: token } });
  }

  async clearRefreshTokens(userId: string | Types.ObjectId): Promise<void> {
    await User.findByIdAndUpdate(userId, { $set: { refreshTokens: [] } });
  }
}

export const userRepository = new UserRepository();
