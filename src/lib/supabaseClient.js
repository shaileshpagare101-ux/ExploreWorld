import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://yaeluhkafzgjrsrhddub.supabase.co';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_BGZnGuFnb5LlSW2TqGOVTA_doPuC2Av';

export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Submit an online inquiry from the ContactSection form.
 */
export async function submitInquiry(payload) {
  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData?.session?.user?.id || null;

  const { error } = await supabase.from('inquiries').insert([
    {
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: payload.email?.trim() || null,
      service: payload.service || 'Domestic Tour Packages',
      travel_date: payload.travelDate || null,
      message: payload.message?.trim() || null,
      source: payload.source || 'contact_form',
      user_id: userId,
    },
  ]);

  if (error) throw error;
  return { success: true };
}

/**
 * Submit a booking request from BookingModal (tours, hotels, deals, services, or custom packages).
 */
export async function submitBooking(payload) {
  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData?.session?.user?.id || null;

  const { error } = await supabase.from('bookings').insert([
    {
      booking_ref: payload.bookingRef,
      service_name: payload.serviceName || 'Travel Package',
      category: payload.category || null,
      destination: payload.destination || null,
      duration: payload.duration || null,
      estimated_price: payload.estimatedPrice || null,
      customer_name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: payload.email?.trim() || null,
      preferred_date: payload.date || null,
      travelers: payload.travelers || null,
      notes: payload.notes?.trim() || null,
      package_details: payload.packageDetails || {},
      user_id: userId,
    },
  ]);

  if (error) throw error;
  return { success: true };
}

/**
 * Log a custom package configuration generated in the Vue.js 3 Package Architect.
 */
export async function saveCustomPackageQuote(payload) {
  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData?.session?.user?.id || null;

  const { error } = await supabase.from('custom_package_quotes').insert([
    {
      destination_zone: payload.destinationZone,
      days: payload.days,
      adults: payload.adults,
      children: payload.children,
      hotel_tier: payload.hotelTier,
      transport_mode: payload.transportMode,
      addons: payload.addons || [],
      currency: payload.currency || 'INR',
      estimated_price: payload.estimatedPrice,
      action_type: payload.actionType || 'quote_generated',
      user_id: userId,
    },
  ]);

  if (error) throw error;
  return { success: true };
}

/**
 * Log searches submitted via the GoTogether search bar.
 */
export async function logSearchInquiry(payload) {
  const { error } = await supabase.from('search_inquiries').insert([
    {
      service_type: payload.serviceType,
      travel_date: payload.date || null,
      origin: payload.from,
      destination: payload.to,
      travelers: payload.travelers,
    },
  ]);

  if (error) throw error;
  return { success: true };
}
