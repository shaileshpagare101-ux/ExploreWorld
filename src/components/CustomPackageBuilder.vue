<template>
  <div class="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white rounded-3xl p-6 md:p-10 shadow-2xl border border-emerald-500/20 relative overflow-hidden">
    <!-- Decorative background glow -->
    <div class="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>

    <!-- Header badge -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
      <div>
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold tracking-wider uppercase mb-2">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Interactive Package Architect (Powered by Vue.js 3)
        </div>
        <h3 class="text-2xl md:text-3xl font-extrabold text-white">
          Build Your Custom Dream Vacation
        </h3>
        <p class="text-slate-400 text-sm mt-1">
          Instant real-time price estimation from Nashik. Personalize your days, hotel class, and adventure pace.
        </p>
      </div>

      <!-- Currency Switcher Badge -->
      <div class="flex items-center bg-slate-800/80 rounded-xl p-1 border border-slate-700">
        <button 
          @click="currency = 'INR'" 
          :class="['px-3 py-1 text-xs font-bold rounded-lg transition-all', currency === 'INR' ? 'bg-emerald-500 text-white shadow' : 'text-slate-400 hover:text-white']"
        >
          ₹ INR
        </button>
        <button 
          @click="currency = 'USD'" 
          :class="['px-3 py-1 text-xs font-bold rounded-lg transition-all', currency === 'USD' ? 'bg-emerald-500 text-white shadow' : 'text-slate-400 hover:text-white']"
        >
          $ USD
        </button>
      </div>
    </div>

    <!-- Step Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      <!-- Left Configurator Form (8 cols) -->
      <div class="lg:col-span-7 space-y-6">
        
        <!-- Destination Zone Picker -->
        <div>
          <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            1. Select Destination Zone
          </label>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              v-for="zone in destinationZones"
              :key="zone.id"
              @click="selectedZone = zone.id"
              type="button"
              :class="[
                'p-3 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between',
                selectedZone === zone.id 
                  ? 'bg-emerald-600/30 border-emerald-400 text-white shadow-lg shadow-emerald-900/30' 
                  : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
              ]"
            >
              <div class="text-xl mb-1">{{ zone.icon }}</div>
              <div>
                <div class="font-bold text-sm leading-snug">{{ zone.name }}</div>
                <div class="text-[11px] text-slate-400">{{ zone.desc }}</div>
              </div>
            </button>
          </div>
        </div>

        <!-- Duration Slider -->
        <div class="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/80">
          <div class="flex justify-between items-center mb-2">
            <label class="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              2. Trip Duration
            </label>
            <span class="text-sm font-bold text-emerald-400 bg-emerald-950/60 px-3 py-0.5 rounded-full border border-emerald-800">
              {{ days }} Days / {{ days - 1 }} Nights
            </span>
          </div>
          <input
            type="range"
            min="2"
            max="15"
            v-model.number="days"
            class="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <div class="flex justify-between text-[11px] text-slate-400 mt-2">
            <span>2 Days (Weekend)</span>
            <span>7 Days (Standard)</span>
            <span>15 Days (Grand)</span>
          </div>
        </div>

        <!-- Travelers Counter -->
        <div class="grid grid-cols-2 gap-4">
          <!-- Adults -->
          <div class="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/80">
            <div class="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Adults (12+ yrs)
            </div>
            <div class="flex items-center justify-between">
              <button
                @click="adults = Math.max(1, adults - 1)"
                type="button"
                class="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center transition"
              >
                -
              </button>
              <span class="text-lg font-extrabold text-white">{{ adults }}</span>
              <button
                @click="adults = Math.min(20, adults + 1)"
                type="button"
                class="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center transition"
              >
                +
              </button>
            </div>
          </div>

          <!-- Children -->
          <div class="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/80">
            <div class="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Children (2-11 yrs)
            </div>
            <div class="flex items-center justify-between">
              <button
                @click="children = Math.max(0, children - 1)"
                type="button"
                class="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center transition"
              >
                -
              </button>
              <span class="text-lg font-extrabold text-white">{{ children }}</span>
              <button
                @click="children = Math.min(10, children + 1)"
                type="button"
                class="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center transition"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <!-- Hotel Class & Travel Style -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <!-- Hotel Class -->
          <div>
            <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              3. Accommodation Standard
            </label>
            <div class="space-y-2">
              <button
                v-for="tier in hotelTiers"
                :key="tier.id"
                @click="hotelTier = tier.id"
                type="button"
                :class="[
                  'w-full p-2.5 rounded-xl text-left border transition flex items-center justify-between text-xs font-semibold',
                  hotelTier === tier.id
                    ? 'bg-emerald-600/30 border-emerald-400 text-white'
                    : 'bg-slate-800/40 border-slate-700 text-slate-300 hover:bg-slate-800'
                ]"
              >
                <span>{{ tier.name }}</span>
                <span class="text-amber-400">{{ tier.stars }}</span>
              </button>
            </div>
          </div>

          <!-- Transport Mode -->
          <div>
            <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              4. Transportation Preference
            </label>
            <div class="space-y-2">
              <button
                v-for="trans in transportModes"
                :key="trans.id"
                @click="transportMode = trans.id"
                type="button"
                :class="[
                  'w-full p-2.5 rounded-xl text-left border transition flex items-center justify-between text-xs font-semibold',
                  transportMode === trans.id
                    ? 'bg-emerald-600/30 border-emerald-400 text-white'
                    : 'bg-slate-800/40 border-slate-700 text-slate-300 hover:bg-slate-800'
                ]"
              >
                <span>{{ trans.icon }} {{ trans.name }}</span>
                <span class="text-slate-400 text-[11px]">{{ trans.type }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Add-on Toggles -->
        <div>
          <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            5. Recommended Add-ons
          </label>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="addon in addOns"
              :key="addon.id"
              @click="toggleAddon(addon.id)"
              type="button"
              :class="[
                'px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5',
                selectedAddons.includes(addon.id)
                  ? 'bg-emerald-500 text-white border-emerald-400 shadow'
                  : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-500'
              ]"
            >
              <span>{{ selectedAddons.includes(addon.id) ? '✓' : '+' }}</span>
              <span>{{ addon.name }}</span>
              <span class="opacity-75">({{ formatPrice(addon.costINR) }})</span>
            </button>
          </div>
        </div>

      </div>

      <!-- Right Estimate Summary & CTA Card (5 cols) -->
      <div class="lg:col-span-5 bg-slate-800/90 rounded-3xl p-6 border border-emerald-500/30 shadow-xl backdrop-blur-md relative">
        <div class="flex items-center justify-between pb-4 border-b border-slate-700">
          <div>
            <span class="text-[11px] uppercase tracking-wider text-emerald-400 font-bold">Estimated Cost</span>
            <h4 class="text-lg font-bold text-white">Tour Summary</h4>
          </div>
          <span class="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-mono font-semibold">
            Live Reactive
          </span>
        </div>

        <!-- Breakdown List -->
        <div class="py-4 space-y-3 text-xs">
          <div class="flex justify-between text-slate-300">
            <span>Destination:</span>
            <span class="font-bold text-white">{{ currentZoneName }}</span>
          </div>
          <div class="flex justify-between text-slate-300">
            <span>Duration:</span>
            <span class="font-bold text-white">{{ days }} Days / {{ days - 1 }} Nights</span>
          </div>
          <div class="flex justify-between text-slate-300">
            <span>Travelers:</span>
            <span class="font-bold text-white">{{ adults }} Adults, {{ children }} Children</span>
          </div>
          <div class="flex justify-between text-slate-300">
            <span>Stay Standard:</span>
            <span class="font-bold text-amber-400">{{ currentHotelName }}</span>
          </div>
          <div class="flex justify-between text-slate-300">
            <span>Departure Hub:</span>
            <span class="font-bold text-emerald-300">Nashik, Maharashtra</span>
          </div>
          <div v-if="selectedAddons.length > 0" class="pt-2 border-t border-slate-700/60 text-slate-400">
            <span class="block mb-1 font-semibold text-slate-300">Selected Perks:</span>
            <ul class="list-disc list-inside space-y-0.5 text-[11px] text-emerald-400">
              <li v-for="id in selectedAddons" :key="id">
                {{ getAddonName(id) }}
              </li>
            </ul>
          </div>
        </div>

        <!-- Big Price Box -->
        <div class="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-500/40 my-4 text-center">
          <span class="text-xs text-slate-400 block mb-1">Estimated Total Package (Taxes Included)</span>
          <div class="text-3xl font-black text-emerald-400 tracking-tight">
            {{ formatPrice(totalEstimatedCost) }}
          </div>
          <div class="text-[11px] text-slate-400 mt-1">
            Approx. {{ formatPrice(Math.round(totalEstimatedCost / (adults + (children ? children * 0.5 : 0)))) }} per person
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="space-y-2.5">
          <!-- WhatsApp Direct Export -->
          <button
            @click="sendWhatsAppInquiry"
            type="button"
            class="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-900/40 transition flex items-center justify-center gap-2"
          >
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.301-.15-1.782-.88-2.058-.98-.276-.101-.476-.15-.678.15-.201.301-.78 0.98-.956 1.18-.175.201-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.494-.894-.798-1.498-1.784-1.674-2.085-.175-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.175.201-.301.301-.502.101-.201.05-.376-.025-.527-.075-.15-.678-1.633-.93-2.238-.244-.59-.492-.51-.678-.519l-.577-.01c-.201 0-.527.075-.803.376s-1.055 1.03-1.055 2.512c0 1.482 1.08 2.914 1.23 3.115.15.201 2.126 3.246 5.15 4.553.72.311 1.282.497 1.72.637.723.23 1.381.198 1.901.12.579-.087 1.782-.728 2.033-1.431.251-.703.251-1.306.175-1.431-.075-.125-.276-.201-.577-.351z"/>
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.18L2.05 22l4.982-1.309A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2a8.17 8.17 0 01-4.22-1.17l-.302-.18-2.955.775.789-2.88-.197-.313A8.173 8.173 0 013.8 12c0-4.522 3.678-8.2 8.2-8.2s8.2 3.678 8.2 8.2-3.678 8.2-8.2 8.2z"/>
            </svg>
            Send Quote to WhatsApp (+91 98765 43210)
          </button>

          <!-- Book / Inquire Button -->
          <button
            @click="triggerBooking"
            type="button"
            class="w-full py-2.5 px-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-100 font-semibold text-xs transition border border-slate-600 flex items-center justify-center gap-1.5"
          >
            <span>Book This Custom Itinerary</span>
            <span>&rarr;</span>
          </button>
        </div>

        <p class="text-[10px] text-slate-400 text-center mt-3">
          *Estimates are indicative and include standard transport from Nashik, stays, and guided sightseeing. Custom group discounts apply!
        </p>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { saveCustomPackageQuote } from '../lib/supabaseClient';

const emit = defineEmits(['bookingRequest']);

const currency = ref('INR');
const selectedZone = ref('domestic');
const days = ref(5);
const adults = ref(2);
const children = ref(0);
const hotelTier = ref('4star');
const transportMode = ref('private-cab');
const selectedAddons = ref(['breakfast', 'transfers']);

const destinationZones = [
  { id: 'nashik', name: 'Nashik & Western Ghats', desc: 'Vineyards & Treks', icon: '🍷', baseDailyCost: 2800 },
  { id: 'domestic', name: 'Incredible India', desc: 'Goa, Kerala, Kashmir', icon: '🇮🇳', baseDailyCost: 4500 },
  { id: 'asia', name: 'Dubai & SE Asia', desc: 'Dubai, Bali, Thailand', icon: '✈️', baseDailyCost: 8500 },
  { id: 'europe', name: 'Europe Grand', desc: 'Swiss, Rome, Paris', icon: '🏰', baseDailyCost: 14000 }
];

const hotelTiers = [
  { id: '3star', name: 'Comfort Boutique (3★)', stars: '★★★☆☆', multiplier: 1.0 },
  { id: '4star', name: 'Premium Heritage (4★)', stars: '★★★★☆', multiplier: 1.4 },
  { id: '5star', name: 'Ultra Luxury & Villa (5★)', stars: '★★★★★', multiplier: 2.1 }
];

const transportModes = [
  { id: 'private-cab', name: 'Private AC Cab / SUV', type: 'Exclusive Chauffeur', icon: '🚗', dailyCost: 2400 },
  { id: 'volvo', name: 'Luxury Sleeper Bus / Train', type: 'Semi-Private', icon: '🚌', dailyCost: 1200 },
  { id: 'flights', name: 'Flight + Cab Transfers', type: 'Fastest Transit', icon: '✈️', dailyCost: 5500 }
];

const addOns = [
  { id: 'breakfast', name: 'Daily Buffet Breakfast & Dinner', costINR: 1500 },
  { id: 'transfers', name: 'Nashik / Airport VIP Transfers', costINR: 2000 },
  { id: 'safari', name: 'Adventure / Desert Safari Passes', costINR: 2500 },
  { id: 'guide', name: 'Dedicated Sightseeing Guide', costINR: 1800 }
];

const toggleAddon = (id) => {
  if (selectedAddons.value.includes(id)) {
    selectedAddons.value = selectedAddons.value.filter(item => item !== id);
  } else {
    selectedAddons.value.push(id);
  }
};

const currentZoneName = computed(() => {
  const z = destinationZones.find(item => item.id === selectedZone.value);
  return z ? z.name : '';
});

const currentHotelName = computed(() => {
  const h = hotelTiers.find(item => item.id === hotelTier.value);
  return h ? h.name : '';
});

const getAddonName = (id) => {
  const a = addOns.find(item => item.id === id);
  return a ? a.name : id;
};

// Total calculation
const totalEstimatedCost = computed(() => {
  const zone = destinationZones.find(item => item.id === selectedZone.value) || destinationZones[1];
  const hotel = hotelTiers.find(item => item.id === hotelTier.value) || hotelTiers[1];
  const transport = transportModes.find(item => item.id === transportMode.value) || transportModes[0];

  const totalPeopleFactor = adults.value + (children.value * 0.5);
  const stayCost = (zone.baseDailyCost * hotel.multiplier) * days.value * Math.ceil(totalPeopleFactor / 2);
  const travelCost = transport.dailyCost * days.value;
  
  let addonCost = 0;
  selectedAddons.value.forEach(id => {
    const addon = addOns.find(a => a.id === id);
    if (addon) addonCost += addon.costINR;
  });

  return Math.round(stayCost + travelCost + addonCost);
});

const formatPrice = (inrVal) => {
  if (currency.value === 'USD') {
    const usd = Math.round(inrVal / 86);
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `₹${inrVal.toLocaleString('en-IN')}`;
};

const currentTransportName = computed(() => {
  const t = transportModes.find(item => item.id === transportMode.value);
  return t ? t.name : transportMode.value;
});

const persistQuote = async (actionType) => {
  try {
    await saveCustomPackageQuote({
      destinationZone: currentZoneName.value,
      days: days.value,
      adults: adults.value,
      children: children.value,
      hotelTier: currentHotelName.value,
      transportMode: currentTransportName.value,
      addons: selectedAddons.value.map(getAddonName),
      currency: currency.value,
      estimatedPrice: formatPrice(totalEstimatedCost.value),
      actionType
    });
  } catch (err) {
    console.warn('Could not log custom package quote:', err);
  }
};

const sendWhatsAppInquiry = () => {
  persistQuote('whatsapp_quote');
  const zone = currentZoneName.value;
  const hotel = currentHotelName.value;
  const price = formatPrice(totalEstimatedCost.value);
  const text = `Hello ExploreWorld Travels (Nashik),%0A%0AI used your custom package builder and would like a quote:%0A- Destination: ${encodeURIComponent(zone)}%0A- Duration: ${days.value} Days%0A- Travelers: ${adults.value} Adults, ${children.value} Children%0A- Accommodation: ${encodeURIComponent(hotel)}%0A- Est. Budget: ${encodeURIComponent(price)}%0A%0APlease contact me with details!`;
  window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
};

const triggerBooking = () => {
  persistQuote('booking_initiated');
  emit('bookingRequest', {
    serviceName: `Custom Package: ${currentZoneName.value}`,
    destination: currentZoneName.value,
    duration: `${days.value} Days / ${days.value - 1} Nights`,
    travelers: `${adults.value} Adults, ${children.value} Children`,
    estimatedPrice: formatPrice(totalEstimatedCost.value),
    hotelType: currentHotelName.value,
    category: 'Customized Tour Package',
    packageDetails: {
      days: days.value,
      adults: adults.value,
      children: children.value,
      hotelType: currentHotelName.value,
      transportMode: currentTransportName.value,
      addons: selectedAddons.value.map(getAddonName),
      currency: currency.value
    }
  });
};
</script>
