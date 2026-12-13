require("dotenv").config();

const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const dbUrl = process.env.ATLASDB_URL;

const sampleListings = [
  {
    "title": "Cozy Beachfront Cottage",
    "description": "Wake up to ocean breezes in this welcoming beachfront cottage. Spend your days swimming, walking along the shore, and enjoying sunset views from the terrace.",
    "price": 4500,
    "location": "Malibu",
    "country": "United States",
    "category": "Beach",
    "image": {
      "filename": "wanderlust-seed-photo-1552733407-5d5c46c3bb3b",
      "url": "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -118.7798,
        34.0259
      ]
    }
  },
  {
    "title": "Modern Downtown Loft",
    "description": "A bright, modern loft close to cafés, museums, public transport, and popular city attractions. Ideal for a convenient city break.",
    "price": 5200,
    "location": "New York City",
    "country": "United States",
    "category": "Iconic Cities",
    "image": {
      "filename": "wanderlust-seed-photo-1501785888041-af3ef285b470",
      "url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -74.006,
        40.7128
      ]
    }
  },
  {
    "title": "Mountain Retreat with Forest Views",
    "description": "Unwind in a peaceful mountain retreat surrounded by pine trees and scenic walking trails. Enjoy quiet mornings and fresh mountain air.",
    "price": 6800,
    "location": "Aspen",
    "country": "United States",
    "category": "Mountains",
    "image": {
      "filename": "wanderlust-seed-photo-1571896349842-33c89424de2d",
      "url": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -106.8175,
        39.1911
      ]
    }
  },
  {
    "title": "Tuscan Farmhouse Stay",
    "description": "Stay in a rustic countryside home surrounded by rolling hills, olive groves, and vineyards. A relaxing base for exploring Tuscany.",
    "price": 7400,
    "location": "Florence",
    "country": "Italy",
    "category": "Farms",
    "image": {
      "filename": "wanderlust-seed-photo-1566073771259-6a8506099945",
      "url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        11.2558,
        43.7696
      ]
    }
  },
  {
    "title": "Secluded Treehouse Getaway",
    "description": "A unique woodland hideaway with a cosy deck and peaceful forest surroundings. Perfect for guests looking to slow down and reconnect with nature.",
    "price": 3900,
    "location": "Portland",
    "country": "United States",
    "category": "Trending",
    "image": {
      "filename": "wanderlust-seed-photo-1520250497591-112f2f40a3f4",
      "url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -122.6784,
        45.5152
      ]
    }
  },
  {
    "title": "Beachfront Paradise",
    "description": "Enjoy easy beach access, warm evenings, and a laid-back coastal atmosphere at this comfortable holiday stay.",
    "price": 6100,
    "location": "Cancun",
    "country": "Mexico",
    "category": "Beach",
    "image": {
      "filename": "wanderlust-seed-photo-1464822759023-fed622ff2c3b",
      "url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -86.8515,
        21.1619
      ]
    }
  },
  {
    "title": "Rustic Cabin by the Lake",
    "description": "Spend your days exploring lakeside trails and your evenings relaxing in a timber cabin with a beautiful natural setting.",
    "price": 4800,
    "location": "Lake Tahoe",
    "country": "United States",
    "category": "Mountains",
    "image": {
      "filename": "wanderlust-seed-photo-1622396481328-9b1b78cdd9fd",
      "url": "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -120.0324,
        39.0968
      ]
    }
  },
  {
    "title": "Cityview Designer Apartment",
    "description": "A stylish apartment with sweeping city views, a comfortable living area, and convenient access to restaurants and entertainment.",
    "price": 5900,
    "location": "Los Angeles",
    "country": "United States",
    "category": "Iconic Cities",
    "image": {
      "filename": "wanderlust-seed-photo-1502784444187-359ac186c5bb",
      "url": "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -118.2437,
        34.0522
      ]
    }
  },
  {
    "title": "Alpine Ski Chalet",
    "description": "A warm alpine chalet near mountain trails and winter sports. Relax indoors after a day exploring the Swiss Alps.",
    "price": 8200,
    "location": "Verbier",
    "country": "Switzerland",
    "category": "Mountains",
    "image": {
      "filename": "wanderlust-seed-photo-1493246507139-91e8fad9978e",
      "url": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        7.2286,
        46.0963
      ]
    }
  },
  {
    "title": "Safari Lodge Escape",
    "description": "Experience the open landscapes of Tanzania from a comfortable lodge. Enjoy peaceful surroundings and memorable views of the savannah.",
    "price": 9500,
    "location": "Serengeti",
    "country": "Tanzania",
    "category": "Trending",
    "image": {
      "filename": "wanderlust-seed-photo-1504280390367-361c6d9f38f4",
      "url": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        34.8888,
        -2.3333
      ]
    }
  },
  {
    "title": "Historic Canal House",
    "description": "Discover Amsterdam from a characterful canal-side home close to galleries, cafés, markets, and the city's famous waterways.",
    "price": 7000,
    "location": "Amsterdam",
    "country": "Netherlands",
    "category": "Iconic Cities",
    "image": {
      "filename": "wanderlust-seed-photo-1618140052121-39fc6db33972",
      "url": "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        4.9041,
        52.3676
      ]
    }
  },
  {
    "title": "Private Island Hideaway",
    "description": "A tranquil island escape with tropical scenery, clear water, and plenty of space to relax away from busy tourist areas.",
    "price": 14500,
    "location": "Fiji",
    "country": "Fiji",
    "category": "Beach",
    "image": {
      "filename": "wanderlust-seed-photo-1602088113235-229c19758e9f",
      "url": "https://images.unsplash.com/photo-1602088113235-229c19758e9f?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        178.065,
        -17.7134
      ]
    }
  },
  {
    "title": "Charming Cotswolds Cottage",
    "description": "Enjoy a peaceful countryside break in a traditional cottage near scenic villages, walking paths, and cosy local pubs.",
    "price": 5600,
    "location": "Cotswolds",
    "country": "United Kingdom",
    "category": "Farms",
    "image": {
      "filename": "wanderlust-seed-photo-1533619239233-6280475a633a",
      "url": "https://images.unsplash.com/photo-1533619239233-6280475a633a?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -1.8433,
        51.833
      ]
    }
  },
  {
    "title": "Historic Brownstone Apartment",
    "description": "Stay in a classic city neighbourhood with restaurants, local shops, parks, and cultural attractions just around the corner.",
    "price": 6300,
    "location": "Boston",
    "country": "United States",
    "category": "Iconic Cities",
    "image": {
      "filename": "wanderlust-seed-photo-1602391833977-358a52198938",
      "url": "https://images.unsplash.com/photo-1602391833977-358a52198938?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -71.0589,
        42.3601
      ]
    }
  },
  {
    "title": "Bali Beach Bungalow",
    "description": "A relaxed tropical bungalow near the coast, with bright interiors and easy access to beach cafés and local markets.",
    "price": 4200,
    "location": "Bali",
    "country": "Indonesia",
    "category": "Beach",
    "image": {
      "filename": "wanderlust-seed-photo-1521401830884-6c03c1c87ebb",
      "url": "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        115.1889,
        -8.4095
      ]
    }
  },
  {
    "title": "Banff Mountain View Cabin",
    "description": "Enjoy the Canadian Rockies from a comfortable cabin surrounded by dramatic peaks, fresh air, and beautiful hiking routes.",
    "price": 7600,
    "location": "Banff",
    "country": "Canada",
    "category": "Mountains",
    "image": {
      "filename": "wanderlust-seed-photo-1670963964797-942df1804579",
      "url": "https://images.unsplash.com/photo-1670963964797-942df1804579?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -115.5708,
        51.1784
      ]
    }
  },
  {
    "title": "Art Deco South Beach Stay",
    "description": "A colourful Art Deco-inspired stay near Miami's beaches, restaurants, nightlife, and famous waterfront promenade.",
    "price": 6800,
    "location": "Miami",
    "country": "United States",
    "category": "Iconic Cities",
    "image": {
      "filename": "wanderlust-seed-photo-1470165301023-58dab8118cc9",
      "url": "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -80.1918,
        25.7617
      ]
    }
  },
  {
    "title": "Phuket Villa with Infinity Pool",
    "description": "Relax in a tropical villa with a private pool and scenic surroundings, within reach of Phuket's beaches and restaurants.",
    "price": 8900,
    "location": "Phuket",
    "country": "Thailand",
    "category": "Amazing Pools",
    "image": {
      "filename": "wanderlust-seed-photo-1585543805890-6051f7829f98",
      "url": "https://images.unsplash.com/photo-1585543805890-6051f7829f98?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        98.3923,
        7.8804
      ]
    }
  },
  {
    "title": "Highland Castle Retreat",
    "description": "A memorable countryside base for exploring rugged landscapes, historic villages, and the quiet beauty of the Scottish Highlands.",
    "price": 9800,
    "location": "Scottish Highlands",
    "country": "United Kingdom",
    "category": "Trending",
    "image": {
      "filename": "wanderlust-seed-photo-1518684079-3c830dcef090",
      "url": "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -4.2026,
        57.4778
      ]
    }
  },
  {
    "title": "Desert Oasis with Private Pool",
    "description": "Enjoy a relaxing desert-inspired stay with a private pool and easy access to Dubai's dining, shopping, and city experiences.",
    "price": 11000,
    "location": "Dubai",
    "country": "United Arab Emirates",
    "category": "Amazing Pools",
    "image": {
      "filename": "wanderlust-seed-photo-1499793983690-e29da59ef1c2",
      "url": "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        55.2708,
        25.2048
      ]
    }
  },
  {
    "title": "Jungle Infinity Pool Villa",
    "description": "Unwind in a private tropical villa surrounded by lush greenery. Take a refreshing dip in the infinity pool, enjoy open-air dining, and explore the cafés and temples of Ubud.",
    "price": 8200,
    "location": "Ubud",
    "country": "Indonesia",
    "category": "Amazing Pools",
    "image": {
      "filename": "wanderlust-seed-pool-1576013551627-0cc20b96c2a7",
      "url": "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        115.2625,
        -8.5069
      ]
    }
  },
  {
    "title": "Rooftop Pool Suite",
    "description": "Enjoy a stylish city stay with access to a rooftop swimming pool and panoramic skyline views. A relaxing base for discovering Dubai's restaurants, beaches, and attractions.",
    "price": 12500,
    "location": "Dubai",
    "country": "United Arab Emirates",
    "category": "Amazing Pools",
    "image": {
      "filename": "wanderlust-seed-pool-1575429198097-ecb0f4d95b55",
      "url": "https://images.unsplash.com/photo-1575429198097-ecb0f4d95b55?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        55.2708,
        25.2048
      ]
    }
  },
  {
    "title": "Lakeside Resort with Heated Pool",
    "description": "Relax beside the lake after a day of exploring Queenstown. This resort-style stay offers mountain scenery, comfortable rooms, and a heated pool for every season.",
    "price": 9100,
    "location": "Queenstown",
    "country": "New Zealand",
    "category": "Amazing Pools",
    "image": {
      "filename": "wanderlust-seed-pool-1572331165267-854da2b10ccc",
      "url": "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        168.6626,
        -45.0312
      ]
    }
  },
  {
    "title": "Parisian Apartment near the Eiffel Tower",
    "description": "Stay in a charming Paris apartment close to cafés, bakeries, galleries, and famous landmarks. Explore the city on foot and return to a cosy space after a day out.",
    "price": 7600,
    "location": "Paris",
    "country": "France",
    "category": "Iconic Cities",
    "image": {
      "filename": "wanderlust-seed-paris-1511739001486-6bfe10ce785f",
      "url": "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        2.3522,
        48.8566
      ]
    }
  },
  {
    "title": "Tokyo Skyline Studio",
    "description": "A compact and thoughtfully designed city studio with quick access to Tokyo's train network, shopping streets, food districts, and cultural attractions.",
    "price": 6900,
    "location": "Tokyo",
    "country": "Japan",
    "category": "Iconic Cities",
    "image": {
      "filename": "wanderlust-seed-tokyo-1540959733332-eab4deabeeaf",
      "url": "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        139.6917,
        35.6895
      ]
    }
  },
  {
    "title": "London Heritage Flat",
    "description": "Settle into a comfortable flat in a classic London neighbourhood, close to historic streets, museums, parks, and convenient public transport.",
    "price": 8400,
    "location": "London",
    "country": "United Kingdom",
    "category": "Iconic Cities",
    "image": {
      "filename": "wanderlust-seed-london-1513635269975-59663e0ac1ad",
      "url": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -0.1276,
        51.5072
      ]
    }
  },
  {
    "title": "Modern Glass House in the Woods",
    "description": "A contemporary hideaway surrounded by trees, designed for slow mornings and quiet evenings. Large windows bring the outdoors in, while nearby trails invite you to explore.",
    "price": 9700,
    "location": "Gatlinburg",
    "country": "United States",
    "category": "Trending",
    "image": {
      "filename": "wanderlust-seed-trending-1600596542815-ffad4c1539a9",
      "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -83.5102,
        35.7143
      ]
    }
  },
  {
    "title": "Minimalist Desert Retreat",
    "description": "Recharge in a peaceful desert home with warm natural textures, open views, and quiet outdoor spaces. A great base for stargazing and exploring the surrounding desert landscape.",
    "price": 8800,
    "location": "Joshua Tree",
    "country": "United States",
    "category": "Trending",
    "image": {
      "filename": "wanderlust-seed-trending-1600607687939-ce8a6c25118c",
      "url": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -116.3131,
        34.1347
      ]
    }
  },
  {
    "title": "Seaside A-Frame Hideaway",
    "description": "Escape to a cosy A-frame stay near the coast. Enjoy ocean air, scenic drives, local seafood, and peaceful evenings surrounded by nature.",
    "price": 7400,
    "location": "Big Sur",
    "country": "United States",
    "category": "Trending",
    "image": {
      "filename": "wanderlust-seed-trending-1449158743715-0a90ebb6d2d8",
      "url": "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80"
    },
    "geometry": {
      "type": "Point",
      "coordinates": [
        -121.8081,
        36.2704
      ]
    }
  }
];

async function seedListings() {
  if (!dbUrl) {
    throw new Error("ATLASDB_URL is missing from your .env file.");
  }

  try {
    await mongoose.connect(dbUrl);
    console.log("Connected to MongoDB.");

    const ownerQuery = process.env.SEED_OWNER_USERNAME
      ? { username: process.env.SEED_OWNER_USERNAME }
      : {};

    const owner = await User.findOne(ownerQuery).sort({ _id: 1 });

    if (!owner) {
      throw new Error(
        "No registered user was found. Register on WanderLust first, or set SEED_OWNER_USERNAME in .env."
      );
    }

    const operations = sampleListings.map((listing) => ({
      updateOne: {
        filter: {
          title: listing.title,
          location: listing.location,
          country: listing.country,
        },
        update: {
          $setOnInsert: {
            ...listing,
            owner: owner._id,
          },
        },
        upsert: true,
      },
    }));

    const result = await Listing.bulkWrite(operations, { ordered: true });

    console.log("Seed operation completed.");
    console.log(`New listings inserted: ${result.upsertedCount}`);
    console.log(`Listings already present: ${result.matchedCount}`);
    console.log(`Total sample listings checked: ${sampleListings.length}`);
  } finally {
    await mongoose.disconnect();
  }
}

seedListings().catch((error) => {
  console.error("Could not seed listings:", error.message);
  process.exitCode = 1;
});
