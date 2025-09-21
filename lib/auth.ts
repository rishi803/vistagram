import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

export function verifyToken(req: NextRequest) {
  const token = req.headers.get('Authorization')?.split(' ')[1];
  console.log('Token:', token);
  if (!token) return null;
  
  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET environment variable is not set');
    return null;
  }
  
  try {
    console.log("JWT Secret at verify time:", process.env.JWT_SECRET);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Decoded:', decoded);
    return (decoded as { userId: string }).userId;
  } catch(error) {
    console.log('Error verifying token:', error);
    return null;
  }
}