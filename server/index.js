import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const enquiriesFile = path.join(dataDir, 'enquiries.json');
const newsletterFile = path.join(dataDir, 'newsletter.json');

const readData = (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data || '[]');
    }
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
  }
  return [];
};

const writeData = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
    return false;
  }
};

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    brand: 'TalesByDora',
    tagline: 'Travel Beyond Dreams',
    timestamp: new Date().toISOString()
  });
});

// Enquiries Endpoint
app.post('/api/enquiries', (req, res) => {
  try {
    const {
      destination,
      travelType,
      departureDate,
      returnDate,
      travelers,
      budget,
      name,
      email,
      phone,
      notes,
      source = 'Smart Travel Planner'
    } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        error: 'Please provide required contact details: name, email, and phone number.'
      });
    }

    const enquiries = readData(enquiriesFile);
    const referenceId = `TBD-${Date.now().toString().slice(-6)}`;
    
    const newEnquiry = {
      id: referenceId,
      source,
      destination: destination || 'Bespoke / Multi-destination',
      travelType: travelType || 'Bespoke Luxury',
      departureDate: departureDate || 'Flexible',
      returnDate: returnDate || 'Flexible',
      travelers: travelers || '2 Adults',
      budget: budget || 'Luxury Tier',
      contact: {
        name,
        email,
        phone
      },
      notes: notes || '',
      status: 'Received',
      assignedConcierge: 'Senior Private Travel Designer',
      createdAt: new Date().toISOString()
    };

    enquiries.unshift(newEnquiry);
    writeData(enquiriesFile, enquiries);

    console.log(`[TalesByDora] New journey enquiry received: ${referenceId} for ${name} (${email})`);

    return res.status(201).json({
      success: true,
      referenceId,
      message: 'Your journey enquiry has been received. A dedicated TalesByDora private travel designer will connect with you within 4 business hours.',
      enquiry: newEnquiry
    });
  } catch (error) {
    console.error('Error handling enquiry:', error);
    return res.status(500).json({
      success: false,
      error: 'Unable to process travel enquiry at this moment. Please reach out via WhatsApp at +91 93549 10181.'
    });
  }
});

// Get Enquiries (for verification & admin)
app.get('/api/enquiries', (req, res) => {
  const enquiries = readData(enquiriesFile);
  res.json({ success: true, count: enquiries.length, data: enquiries });
});

// Newsletter Subscription Endpoint
app.post('/api/newsletter', (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.includes('@')) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address.'
      });
    }

    const subscribers = readData(newsletterFile);
    const existing = subscribers.find((sub) => sub.email.toLowerCase() === email.toLowerCase());

    if (existing) {
      return res.status(200).json({
        success: true,
        message: 'Welcome back. You are already subscribed to the TalesByDora Private Travel Dispatch.'
      });
    }

    const newSub = {
      email: email.toLowerCase().trim(),
      subscribedAt: new Date().toISOString()
    };

    subscribers.push(newSub);
    writeData(newsletterFile, subscribers);

    return res.status(201).json({
      success: true,
      message: 'Welcome to the TalesByDora Circle. You will receive our monthly editorial journal and exclusive travel privileges.'
    });
  } catch (error) {
    console.error('Error in newsletter subscription:', error);
    return res.status(500).json({
      success: false,
      error: 'Unable to subscribe at this moment. Please try again shortly.'
    });
  }
});

// AI Travel Assistant Endpoint
app.post('/api/ai/recommend', (req, res) => {
  try {
    const { query } = req.body;
    const q = (query || '').toLowerCase();

    // Default: Maldives
    let recommendation = {
      matchedDestination: 'Maldives',
      country: 'Republic of Maldives',
      itineraryTitle: 'Maldives Aqua Bliss & Private Island Escape',
      estimatedBudget: 'Starting from ₹1,85,000 / person',
      idealDuration: '5 to 7 Days',
      bestSeason: 'November to April',
      whyThisMatches: 'Perfect for couples seeking ultimate turquoise seclusion, private water villas, and serene barefoot dining.',
      suggestedPacing: [
        'Day 1-2: Seaplane arrival & private overwater pool villa relaxation',
        'Day 3: Private catamaran sunset sail with manta ray snorkeling',
        'Day 4: Submerged coral dining & beach starlight cinema',
        'Day 5: Rejuvenating Ayurvedic spa & departure'
      ],
      sustainabilityNote: '10 indigenous trees will be planted in your name with GPS tracking upon booking.'
    };

    if (q.includes('switzerland') || q.includes('swiss') || q.includes('snow') || q.includes('mountain') || q.includes('alps') || q.includes('europe')) {
      recommendation = {
        matchedDestination: 'Switzerland',
        country: 'Switzerland',
        itineraryTitle: 'Alpine Grandeur: Glacier Express & Zermatt Chalets',
        estimatedBudget: 'Starting from ₹2,40,000 / person',
        idealDuration: '7 to 10 Days',
        bestSeason: 'June to September (Alpine green) or Dec to March (Winter snow)',
        whyThisMatches: 'Unmatched alpine scenery, world-renowned rail journeys in panoramic Excellence Class, and luxury chalets beneath the Matterhorn.',
        suggestedPacing: [
          'Day 1-2: Lake Lucerne vintage salon boat & historic Old Town',
          'Day 3-4: Glacier Express panoramic ride to Zermatt & Matterhorn vistas',
          'Day 5-6: Gornergrat cogwheel train & St. Moritz thermal wellness',
          'Day 7: Lavaux terraced vineyards & Lake Geneva farewell'
        ],
        sustainabilityNote: '10 trees planted with GPS certificate tracking to preserve alpine and global ecosystems.'
      };
    } else if (q.includes('bali') || q.includes('indonesia') || q.includes('temple') || q.includes('ubud') || q.includes('solo')) {
      recommendation = {
        matchedDestination: 'Bali',
        country: 'Indonesia',
        itineraryTitle: 'Bali Luxe Horizon: Rainforest Sanctuaries & Uluwatu Cliffs',
        estimatedBudget: 'Starting from ₹95,000 / person',
        idealDuration: '6 to 8 Days',
        bestSeason: 'April to October',
        whyThisMatches: 'Spiritual renewal, private jungle pool villas in Ubud, cliffside fine dining in Uluwatu, and authentic Balinese water blessings.',
        suggestedPacing: [
          'Day 1-2: Ubud rainforest villa arrival & private Balinese chef dinner',
          'Day 3: Private Tirta Empul sacred water blessing & hidden waterfalls',
          'Day 4: Mount Batur caldera private helicopter flight',
          'Day 5-6: Uluwatu cliffside estate, sunset fire dance, and Jimbaran bay seafood'
        ],
        sustainabilityNote: '10 indigenous trees planted at your destination with GPS certificate.'
      };
    } else if (q.includes('dubai') || q.includes('desert') || q.includes('yacht') || q.includes('abu dhabi')) {
      recommendation = {
        matchedDestination: 'Dubai & Abu Dhabi',
        country: 'United Arab Emirates',
        itineraryTitle: 'Dubai Prestige Escape & Desert Conservation Haven',
        estimatedBudget: 'Starting from ₹1,10,000 / person',
        idealDuration: '5 to 6 Days',
        bestSeason: 'October to April',
        whyThisMatches: 'High-octane luxury skyline living combined with vintage 1950s Land Rover desert conservation safaris and private yacht charters.',
        suggestedPacing: [
          'Day 1: Palm Jumeirah luxury suite arrival & VIP meet-and-assist',
          'Day 2: Private 68ft yacht sunset charter & Dubai Marina skyline',
          'Day 3: Abu Dhabi cultural immersion & Louvre private docent tour',
          'Day 4: Royal desert safari with falconry & starlit Bedouin banquet',
          'Day 5: Burj Khalifa high tea & luxury departure'
        ],
        sustainabilityNote: '10 indigenous trees planted with GPS coordinates provided.'
      };
    } else if (q.includes('italy') || q.includes('rome') || q.includes('amalfi') || q.includes('florence') || q.includes('tuscany') || q.includes('wine')) {
      recommendation = {
        matchedDestination: 'Italy',
        country: 'Italy',
        itineraryTitle: 'La Dolce Vita: Rome, Florence, Tuscany & Amalfi Coast',
        estimatedBudget: 'Starting from ₹2,20,000 / person',
        idealDuration: '8 to 12 Days',
        bestSeason: 'April to June & September to October',
        whyThisMatches: 'Private vintage Riva boat charters along Positano cliffs, after-hours Vatican access, and exclusive Chianti private vineyard estates.',
        suggestedPacing: [
          'Day 1-3: Eternal Rome, private Colosseum & Borghese Gallery after-hours',
          'Day 4-6: Florence Renaissance masterworks & private Tuscan villa truffle hunting',
          'Day 7-9: Amalfi Coast, Positano cliffside suite & private Riva yacht to Capri',
          'Day 10: Ravello panoramic gardens & sunset farewell aperitivo'
        ],
        sustainabilityNote: '10 trees planted with GPS coordinate certification.'
      };
    } else if (q.includes('thailand') || q.includes('phuket') || q.includes('samui') || q.includes('bangkok') || q.includes('budget') || q.includes('1 lakh')) {
      recommendation = {
        matchedDestination: 'Thailand',
        country: 'Thailand',
        itineraryTitle: 'Thailand Thrill & Tranquility: Island Villas & Culture',
        estimatedBudget: 'Starting from ₹75,000 / person',
        idealDuration: '6 to 8 Days',
        bestSeason: 'November to April',
        whyThisMatches: 'Exceptional luxury value: oceanfront pool villas in Koh Samui, ethical elephant sanctuaries in Chiang Mai, and private longtail island cruises.',
        suggestedPacing: [
          'Day 1-2: Chao Phraya riverfront suite in Bangkok & private canal boat',
          'Day 3-4: Chiang Mai ethical elephant care & misty mountain tea estates',
          'Day 5-7: Koh Samui hillside infinity pool villa & private catamaran sail'
        ],
        sustainabilityNote: '10 indigenous trees planted with GPS verification.'
      };
    } else if (q.includes('mauritius') || q.includes('island') || q.includes('reef') || q.includes('lagoon')) {
      recommendation = {
        matchedDestination: 'Mauritius',
        country: 'Mauritius',
        itineraryTitle: 'Sun-Kissed Mauritius Retreat & Le Morne Escape',
        estimatedBudget: 'Starting from ₹1,35,000 / person',
        idealDuration: '6 to 8 Days',
        bestSeason: 'May to December',
        whyThisMatches: 'Volcanic luxury backdrop, helicopter flights over the underwater waterfall, Creole culinary masterclasses, and barrier reef catamarans.',
        suggestedPacing: [
          'Day 1-2: Le Morne peninsula beachfront suite & sunset dolphin spotting',
          'Day 3-4: Chamarel Seven Coloured Earth & private sugarcane rum tasting',
          'Day 5-6: Underwater waterfall helicopter flight & private catamaran sailing'
        ],
        sustainabilityNote: '10 indigenous trees planted with GPS tracking.'
      };
    } else if (q.includes('australia') || q.includes('sydney') || q.includes('uluru') || q.includes('reef')) {
      recommendation = {
        matchedDestination: 'Australia',
        country: 'Australia',
        itineraryTitle: 'Iconic Australia Odyssey: Sydney, Reef & Outback',
        estimatedBudget: 'Starting from ₹3,10,000 / person',
        idealDuration: '10 to 14 Days',
        bestSeason: 'September to November & March to May',
        whyThisMatches: 'Untamed continent of luxury: private Great Barrier Reef seaplane pontoon, Longitude 131° eco-tents at Uluru, and private Sydney Harbour sailing.',
        suggestedPacing: [
          'Day 1-4: Sydney Opera House private docent tour & harbour yacht cruise',
          'Day 5-8: Uluru sacred red monolith & starlit desert dining at Longitude 131°',
          'Day 9-12: Outer Great Barrier Reef seaplane landing & private marine ecology'
        ],
        sustainabilityNote: '10 indigenous trees planted with GPS tracking.'
      };
    }

    return res.json({
      success: true,
      query: query || 'Luxury Bespoke Travel',
      conciergeGreeting: 'Hello! I am Dora, your bespoke travel curator. Based on your desire, here is a thoughtfully tailored recommendation crafted to match your rhythm:',
      recommendation
    });
  } catch (error) {
    console.error('Error in AI assistant endpoint:', error);
    return res.status(500).json({
      success: false,
      error: 'Unable to formulate AI recommendation. Please contact our human concierge directly.'
    });
  }
});

// Serve static frontend build if present
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// Start Server
app.listen(PORT, () => {
  console.log(`[TalesByDora API] Luxury Travel Server running on http://localhost:${PORT}`);
});
