import { redirect } from 'next/navigation';

export default function CheckoutSuccess() {
  // Redirect to homepage if someone hits this directly (should only be accessed after checkout)
  redirect('/');
}