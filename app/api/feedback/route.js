import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

// 1. Customer Submits Feedback
export async function POST(request) {
  try {
    const body = await request.json();
    const { tableNumber, billNumber, rating, selectedTags, comments, phone } = body;

    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating (1-5) is required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('restaurant_db');

    const newFeedback = {
      tableNumber: tableNumber || 'N/A',
      billNumber: billNumber || 'N/A',
      rating,
      selectedTags: selectedTags || [],
      comments: comments || '',
      phone: phone || '',
      createdAt: new Date(),
    };

    await db.collection('feedbacks').insertOne(newFeedback);

    return NextResponse.json({ success: true, message: 'Feedback recorded' }, { status: 200 });
  } catch (error) {
    console.error('Database POST Error:', error);
    return NextResponse.json({ error: 'Failed to save feedback' }, { status: 500 });
  }
}

// 2. Admin Fetches All Feedback
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('restaurant_db');

    const feedbacks = await db
      .collection('feedbacks')
      .find({})
      .sort({ createdAt: -1 }) // Most recent first
      .toArray();

    return NextResponse.json({ success: true, data: feedbacks }, { status: 200 });
  } catch (error) {
    console.error('Database GET Error:', error);
    return NextResponse.json({ error: 'Failed to fetch feedback' }, { status: 500 });
  }
}