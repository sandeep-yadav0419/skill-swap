import { NextFunction, Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AppError } from '../utils/AppError';

export function validateRequest(req: Request, _res: Response, next: NextFunction): void {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const messages = result
    .array()
    .map((e) => (e.type === 'field' ? `${e.path}: ${e.msg}` : e.msg))
    .join('; ');

  next(AppError.badRequest(messages, 'VALIDATION_ERROR'));
}
