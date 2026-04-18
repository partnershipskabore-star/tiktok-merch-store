import { NextRequest, NextResponse } from 'next/server';
import { createPaymentIntent } from '@/lib/stripe';
import { supabase } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { amount, currency, description, metadata } = await request.json();
    
    // Create Stripe PaymentIntent
    const { clientSecret, paymentIntentId } = await createPaymentIntent({
      amount,
      currency: currency || 'usd',
      description,
      metadata
    });
    
    // Save order details to database (initial) 
    const { data, error } = await supabase
      .from('orders')
      .insert([
        {
          stripe_payment_intent: paymentIntentId,
          customer_email: metadata?.customer_email || '',
          customer_name: metadata?.customer_name || '',
          shipping_address: metadata?.shipping_address || {},
          line_items: metadata?.line_items || [],
          total_amount: amount / 100, // Convert from cents to dollars
          status: 'pending'
        }
      ])
      .select();
    
    if (error) {
      throw new Error(error.message);
    }
    
    return NextResponse.json({ 
      clientSecret,
      paymentIntentId
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to process checkout' }, 
      { status: 500 }
    );
  }
}