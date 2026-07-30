import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    const envUser = process.env.ADMIN_USERNAME;
    const envPass = process.env.ADMIN_PASSWORD;

    // Check if client input matches server environment variables
    if (username === envUser && password === envPass) {
      return NextResponse.json({ success: true, message: 'Authenticated' }, { status: 200 });
    } else {
      return NextResponse.json({ success: false, error: 'Invalid Username or Password' }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}