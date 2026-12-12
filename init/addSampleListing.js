require("dotenv").config();

const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const dbUrl = process.env.ATLASDB_URL;

const sampleListing = {
  title: "Mountain Escape - Cozy Wooden Cabin",
  description:
    "Escape to this beautiful wooden cabin surrounded by breathtaking mountain views and lush green forests. Enjoy peaceful mornings with a cup of coffee on the balcony, explore nearby hiking trails, and experience the beauty of nature. Perfect for couples, families, and nature lovers.",
  image: {
    filename: "mountain-escape-manali",
    url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
  },
  price: 4500,
  location: "Manali",
  country: "India",
  geometry: {
    type: "Point",
    // GeoJSON coordinates are [longitude, latitude].
    coordinates: [77.1892, 32.2396],
  },
  category: "Mountains",
};

async function addSampleListing() {
  if (!dbUrl) {
    throw new Error("ATLASDB_URL is missing. Add your MongoDB Atlas connection string to .env.");
  }

  await mongoose.connect(dbUrl);

  try {
    // The listing page expects every listing to have a populated owner.
    // Use the oldest registered account unless a username is supplied.
    const ownerQuery = process.env.SAMPLE_LISTING_OWNER_USERNAME
      ? { username: process.env.SAMPLE_LISTING_OWNER_USERNAME }
      : {};

    const owner = await User.findOne(ownerQuery).sort({ _id: 1 });

    if (!owner) {
      throw new Error(
        "No matching user was found. Register an account first, or set SAMPLE_LISTING_OWNER_USERNAME in .env."
      );
    }

    // Prevent duplicate inserts when this script is run more than once.
    const result = await Listing.updateOne(
      {
        title: sampleListing.title,
        location: sampleListing.location,
        country: sampleListing.country,
      },
      {
        $setOnInsert: {
          ...sampleListing,
          owner: owner._id,
        },
      },
      {
        upsert: true,
        runValidators: true,
      }
    );

    if (result.upsertedCount === 1) {
      console.log("Sample Manali listing was inserted successfully.");
    } else {
      console.log("The sample Manali listing already exists. No duplicate was created.");
    }
  } finally {
    await mongoose.disconnect();
  }
}

addSampleListing().catch((error) => {
  console.error("Could not add the sample listing:", error.message);
  process.exitCode = 1;
});
