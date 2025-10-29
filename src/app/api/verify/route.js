import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.json(
        { error: 'Verification token is required' },
        { status: 400 }
      );
    }

    // Connect to database
    await connectDB();

    try {
      // Verify JWT token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const { email } = decoded;

      // Find user by email
      const user = await User.findOne({ email });
      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      // Check if already verified
      if (user.verified) {
        return NextResponse.json(
          { message: 'Account is already verified' },
          { status: 200 }
        );
      }

      // Update user as verified
      user.verified = true;
      user.verificationToken = undefined; // Remove the token
      await user.save();

      return NextResponse.json(
        { message: 'Account verified successfully' },
        { status: 200 }
      );

    } catch (jwtError) {
      if (jwtError.name === 'TokenExpiredError') {
        return NextResponse.json(
          { error: 'Verification token has expired. Please sign up again.' },
          { status: 400 }
        );
      } else if (jwtError.name === 'JsonWebTokenError') {
        return NextResponse.json(
          { error: 'Invalid verification token' },
          { status: 400 }
        );
      } else {
        throw jwtError;
      }
    }

  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
