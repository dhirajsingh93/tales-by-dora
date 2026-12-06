const ENQUIRIES_KEY = 'talesbydora_enquiries';
const NEWSLETTER_KEY = 'talesbydora_newsletter';

const readStorage = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
};

export const api = {
  async submitEnquiry(enquiryData) {
    const referenceId = `TBD-${Date.now().toString().slice(-6)}`;
    const newEnquiry = {
      id: referenceId,
      ...enquiryData,
      status: 'Received',
      createdAt: new Date().toISOString()
    };

    const existing = readStorage(ENQUIRIES_KEY);
    existing.unshift(newEnquiry);
    writeStorage(ENQUIRIES_KEY, existing);

    return {
      success: true,
      referenceId,
      message:
        'Your journey enquiry has been received. A dedicated TalesByDora private travel designer will connect with you shortly.',
      enquiry: newEnquiry
    };
  },

  async subscribeNewsletter(email) {
    const normalized = (email || '').toLowerCase().trim();
    const subscribers = readStorage(NEWSLETTER_KEY);
    const alreadySubscribed = subscribers.some((sub) => sub.email === normalized);

    if (alreadySubscribed) {
      return {
        success: true,
        message: 'Welcome back. You are already subscribed to the TalesByDora Private Travel Dispatch.'
      };
    }

    subscribers.push({
      email: normalized,
      subscribedAt: new Date().toISOString()
    });
    writeStorage(NEWSLETTER_KEY, subscribers);

    return {
      success: true,
      message:
        'Welcome to the TalesByDora Circle. You will receive our monthly editorial journal and exclusive travel privileges.'
    };
  },

  async askAITravelAssistant(queryPayload) {
    const query = queryPayload?.query || '';
    const q = query.toLowerCase();

    let recommendation = {
      matchedDestination: 'Maldives',
      country: 'Republic of Maldives',
      itineraryTitle: 'Maldives Aqua Bliss & Private Island Escape',
      estimatedBudget: 'Starting from ₹1,85,000 / person',
      idealDuration: '5 to 7 Days',
      bestSeason: 'November to April',
      whyThisMatches:
        'Perfect for couples seeking ultimate turquoise seclusion, private water villas, and serene barefoot dining.',
      suggestedPacing: [
        'Day 1-2: Seaplane arrival & private overwater pool villa relaxation',
        'Day 3: Private catamaran sunset sail with manta ray snorkeling',
        'Day 4: Submerged coral dining & beach starlight cinema',
        'Day 5: Rejuvenating Ayurvedic spa & departure'
      ],
      sustainabilityNote: '10 indigenous trees will be planted in your name with GPS tracking upon booking.'
    };

    if (
      q.includes('switzerland') ||
      q.includes('swiss') ||
      q.includes('snow') ||
      q.includes('mountain') ||
      q.includes('alps') ||
      q.includes('europe')
    ) {
      recommendation = {
        matchedDestination: 'Switzerland',
        country: 'Switzerland',
        itineraryTitle: 'Alpine Grandeur: Glacier Express & Zermatt Chalets',
        estimatedBudget: 'Starting from ₹2,40,000 / person',
        idealDuration: '7 to 10 Days',
        bestSeason: 'June to September (Alpine green) or Dec to March (Winter snow)',
        whyThisMatches:
          'Unmatched alpine scenery, world-renowned rail journeys in panoramic Excellence Class, and luxury chalets beneath the Matterhorn.',
        suggestedPacing: [
          'Day 1-2: Lake Lucerne vintage salon boat & historic Old Town',
          'Day 3-4: Glacier Express panoramic ride to Zermatt & Matterhorn vistas',
          'Day 5-6: Gornergrat cogwheel train & St. Moritz thermal wellness',
          'Day 7: Lavaux terraced vineyards & Lake Geneva farewell'
        ],
        sustainabilityNote: '10 trees planted with GPS certificate tracking to preserve alpine and global ecosystems.'
      };
    } else if (
      q.includes('bali') ||
      q.includes('indonesia') ||
      q.includes('temple') ||
      q.includes('ubud') ||
      q.includes('solo')
    ) {
      recommendation = {
        matchedDestination: 'Bali',
        country: 'Indonesia',
        itineraryTitle: 'Bali Luxe Horizon: Rainforest Sanctuaries & Uluwatu Cliffs',
        estimatedBudget: 'Starting from ₹95,000 / person',
        idealDuration: '6 to 8 Days',
        bestSeason: 'April to October',
        whyThisMatches:
          'Spiritual renewal, private jungle pool villas in Ubud, cliffside fine dining in Uluwatu, and authentic Balinese water blessings.',
        suggestedPacing: [
          'Day 1-2: Ubud rainforest villa arrival & private Balinese chef dinner',
          'Day 3: Private Tirta Empul sacred water blessing & hidden waterfalls',
          'Day 4: Mount Batur caldera private helicopter flight',
          'Day 5-6: Uluwatu cliffside estate, sunset fire dance, and Jimbaran bay seafood'
        ],
        sustainabilityNote: '10 indigenous trees planted at your destination with GPS certificate.'
      };
    } else if (
      q.includes('dubai') ||
      q.includes('desert') ||
      q.includes('yacht') ||
      q.includes('abu dhabi')
    ) {
      recommendation = {
        matchedDestination: 'Dubai & Abu Dhabi',
        country: 'United Arab Emirates',
        itineraryTitle: 'Dubai Prestige Escape & Desert Conservation Haven',
        estimatedBudget: 'Starting from ₹1,10,000 / person',
        idealDuration: '5 to 6 Days',
        bestSeason: 'October to April',
        whyThisMatches:
          'High-octane luxury skyline living combined with vintage 1950s Land Rover desert conservation safaris and private yacht charters.',
        suggestedPacing: [
          'Day 1: Palm Jumeirah luxury suite arrival & VIP meet-and-assist',
          'Day 2: Private 68ft yacht sunset charter & Dubai Marina skyline',
          'Day 3: Abu Dhabi cultural immersion & Louvre private docent tour',
          'Day 4: Royal desert safari with falconry & starlit Bedouin banquet',
          'Day 5: Burj Khalifa high tea & luxury departure'
        ],
        sustainabilityNote: '10 indigenous trees planted with GPS coordinates provided.'
      };
    } else if (
      q.includes('italy') ||
      q.includes('rome') ||
      q.includes('amalfi') ||
      q.includes('florence') ||
      q.includes('tuscany') ||
      q.includes('wine')
    ) {
      recommendation = {
        matchedDestination: 'Italy',
        country: 'Italy',
        itineraryTitle: 'La Dolce Vita: Rome, Florence, Tuscany & Amalfi Coast',
        estimatedBudget: 'Starting from ₹2,20,000 / person',
        idealDuration: '8 to 12 Days',
        bestSeason: 'April to June & September to October',
        whyThisMatches:
          'Private vintage Riva boat charters along Positano cliffs, after-hours Vatican access, and exclusive Chianti private vineyard estates.',
        suggestedPacing: [
          'Day 1-3: Eternal Rome, private Colosseum & Borghese Gallery after-hours',
          'Day 4-6: Florence Renaissance masterworks & private Tuscan villa truffle hunting',
          'Day 7-9: Amalfi Coast, Positano cliffside suite & private Riva yacht to Capri',
          'Day 10: Ravello panoramic gardens & sunset farewell aperitivo'
        ],
        sustainabilityNote: '10 trees planted with GPS coordinate certification.'
      };
    } else if (
      q.includes('thailand') ||
      q.includes('phuket') ||
      q.includes('samui') ||
      q.includes('bangkok') ||
      q.includes('budget') ||
      q.includes('1 lakh') ||
      q.includes('1.5 lakh')
    ) {
      recommendation = {
        matchedDestination: 'Thailand',
        country: 'Thailand',
        itineraryTitle: 'Thailand Thrill & Tranquility: Island Villas & Culture',
        estimatedBudget: 'Starting from ₹75,000 / person',
        idealDuration: '6 to 8 Days',
        bestSeason: 'November to April',
        whyThisMatches:
          'Exceptional luxury value: oceanfront pool villas in Koh Samui, ethical elephant sanctuaries in Chiang Mai, and private longtail island cruises.',
        suggestedPacing: [
          'Day 1-2: Chao Phraya riverfront suite in Bangkok & private canal boat',
          'Day 3-4: Chiang Mai ethical elephant care & misty mountain tea estates',
          'Day 5-7: Koh Samui hillside infinity pool villa & private catamaran sail'
        ],
        sustainabilityNote: '10 indigenous trees planted with GPS verification.'
      };
    } else if (
      q.includes('mauritius') ||
      q.includes('island') ||
      q.includes('reef') ||
      q.includes('lagoon')
    ) {
      recommendation = {
        matchedDestination: 'Mauritius',
        country: 'Mauritius',
        itineraryTitle: 'Sun-Kissed Mauritius Retreat & Le Morne Escape',
        estimatedBudget: 'Starting from ₹1,35,000 / person',
        idealDuration: '6 to 8 Days',
        bestSeason: 'May to December',
        whyThisMatches:
          'Volcanic luxury backdrop, helicopter flights over the underwater waterfall, Creole culinary masterclasses, and barrier reef catamarans.',
        suggestedPacing: [
          'Day 1-2: Le Morne peninsula beachfront suite & sunset dolphin spotting',
          'Day 3-4: Chamarel Seven Coloured Earth & private sugarcane rum tasting',
          'Day 5-6: Underwater waterfall helicopter flight & private catamaran sailing'
        ],
        sustainabilityNote: '10 indigenous trees planted with GPS tracking.'
      };
    } else if (
      q.includes('australia') ||
      q.includes('sydney') ||
      q.includes('uluru') ||
      q.includes('reef')
    ) {
      recommendation = {
        matchedDestination: 'Australia',
        country: 'Australia',
        itineraryTitle: 'Iconic Australia Odyssey: Sydney, Reef & Outback',
        estimatedBudget: 'Starting from ₹3,10,000 / person',
        idealDuration: '10 to 14 Days',
        bestSeason: 'September to November & March to May',
        whyThisMatches:
          'Untamed continent of luxury: private Great Barrier Reef seaplane pontoon, Longitude 131° eco-tents at Uluru, and private Sydney Harbour sailing.',
        suggestedPacing: [
          'Day 1-4: Sydney Opera House private docent tour & harbour yacht cruise',
          'Day 5-8: Uluru sacred red monolith & starlit desert dining at Longitude 131°',
          'Day 9-12: Outer Great Barrier Reef seaplane landing & private marine ecology'
        ],
        sustainabilityNote: '10 indigenous trees planted with GPS tracking.'
      };
    }

    return {
      success: true,
      query: query || 'Luxury Bespoke Travel',
      conciergeGreeting:
        'Hello! I am Dora, your bespoke travel curator. Based on your desire, here is a thoughtfully tailored recommendation crafted to match your rhythm:',
      recommendation
    };
  }
};
