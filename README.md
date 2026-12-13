
# Wanderlust

Wanderlust is a full-stack travel listing web application where users can explore destinations, create and manage listings, upload photos, and share reviews.

## Live Demo

https://wanderlust-xndv.onrender.com/

## Features

- Browse travel listings and view listing details.
- Filter listings by category.
- Register, log in, and log out.
- Create, edit, and delete listings.
- Upload listing images using Cloudinary.
- Display listing locations using Mapbox.
- Add and delete reviews.
- Restrict listing modifications to listing owners.
- Restrict review deletion to review authors.
- Store sessions in MongoDB.
- Display success and error messages.
- Validate listing and review data using Joi.

## Tech Stack

- Node.js
- Express.js 5
- MongoDB
- Mongoose
- EJS and EJS-Mate
- Passport.js
- Express Session
- Connect Mongo
- Cloudinary
- Multer
- Mapbox
- Joi

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Yasirraza2004/WanderLust.git
cd WanderLust
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

Configure:

- ATLASDB_URL
- SECRET
- MAP_TOKEN
- CLOUDINARY_CLOUD_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET

Never upload your actual `.env` file to GitHub.

### 4. Run the application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Open http://localhost:8080 in your browser.

## Deployment

The application is deployed on Render. Configure all required environment variables in your hosting provider.

## License

ISC

