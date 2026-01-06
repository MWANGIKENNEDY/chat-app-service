import { Request, Response, NextFunction } from "express";

/**
 * Mock authentication middleware for development/testing
 * In production, replace this with proper JWT/session authentication
 */
export const mockAuth = (req: Request, res: Response, next: NextFunction) => {
  // For development: use userId from header or default to first seeded user
  const userId = req.headers['x-user-id'] as string || 'ccc76fd6-ac64-4b00-995c-caab31a90496'; // Alice Johnson's ID from seed
  
  req.auth = {
    userId: userId
  };
  
  next();
};

/**
 * Real authentication middleware (placeholder)
 * Implement this with your preferred auth strategy (JWT, sessions, etc.)
 */
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  // TODO: Implement real authentication
  // Example with JWT:
  // const token = req.headers.authorization?.split(' ')[1];
  // if (!token) return res.status(401).json({ message: "No token provided" });
  // 
  // try {
  //   const decoded = jwt.verify(token, process.env.JWT_SECRET);
  //   req.auth = { userId: decoded.userId };
  //   next();
  // } catch (error) {
  //   return res.status(401).json({ message: "Invalid token" });
  // }
  
  return res.status(401).json({ message: "Authentication not implemented" });
};