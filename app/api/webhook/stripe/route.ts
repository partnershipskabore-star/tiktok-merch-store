import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabase } from '@/lib/db';
import { createPrintfulOrder } from '@/lib/printful';

const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const sig = request.headers.get('stripe-signature');
    
    if (!sig || !STRIPE_WEBHOOK_SECRET) {
      return new Response('Missing webhook signature or secret', { status: 400 });
    }
    
    const event = stripe.webhooks.constructEvent(body, sig, STRIPE_WEBHOOK_SECRET);
    
    // Handle the event
    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        
        // Update order status in database
        const { error } = await supabase
          .from('orders')
          .update({ 
            status: 'paid',
            printful_order_id: paymentIntent.id
          })
          .eq('stripe_payment_intent', paymentIntent.id);
        
        if (error) {
          console.error('Database error updating order:', error);
          // Don't throw - webhook should return 200 even if database update fails
        }
        
        // Create Printful order
        try {
          // This is a simplified example - in reality you'd get the actual order details
          // from the payment_intent metadata or database lookup
          console.log('Creating Printful order for:', paymentIntent.id);
          // await createPrintfulOrder({...});
        } catch (printfulError) {
          console.error('Printful order creation failed:', printfulError);
          // Don't fail the webhook on Printful failure
        }
        break;
        
      case 'payment_intent.payment_failed':
        const paymentFailed = event.data.object;
        
        // Update order status to failed
        const { error: updateError } = await supabase
          .from('orders')
          .update({ status: 'failed' })
          .eq('stripe_payment_intent', paymentFailed.id);
        
        if (updateError) {
          console.error('Database error updating failed order:', updateError);
        }
        break;
        
      default:
        console.log(`Unhandled event type ${event.type}`);
    }
    
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return new Response(`Webhook Error: ${error}`, { status: 400 });
  }
}