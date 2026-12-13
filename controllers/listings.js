const Listing = require("../models/listing");
const Review = require("../models/review");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });
const ExpressError = require("../utils/ExpressError.js");


module.exports.index = async (req, res) => {
    const { category } = req.query;

    let allListings;

    if (category) {
        allListings = await Listing.find({ category: category });
    } else {
        allListings = await Listing.find({});
    }

    res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
      .populate({
        path: "reviews",
        populate: {
          path: "author",
        },
      })
      .populate("owner");
    if (!listing) {
      req.flash("error", "Listing you requested for does not exist!");
      return res.redirect("/listings");
    }
    // console.log(listing);
    res.render("listings/show.ejs", { listing });
  };

 
module.exports.createListing = async (req, res) => {
  if (!req.file) {
    throw new ExpressError(400, "Please upload a listing image.");
  }

  const response = await geocodingClient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 1,
    })
    .send();

  const feature = response.body.features[0];

  if (!feature) {
    throw new ExpressError(
      400,
      "Could not find the location. Please enter a valid location."
    );
  }

  const newListing = new Listing(req.body.listing);

  newListing.owner = req.user._id;
  newListing.image = {
    url: req.file.path,
    filename: req.file.filename,
  };
  newListing.geometry = feature.geometry;

  await newListing.save();

  req.flash("success", "New listing created!");
  res.redirect("/listings");
};


  module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Listing you requested for does not exist!");
      return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_100");
    res.render("listings/edit.ejs", { listing, originalImageUrl });
  };

  module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if (typeof req.file !== "undefined") {
      let url = req.file.path;
      let filename = req.file.filename;
      listing.image = { url, filename };
      await listing.save();
    }
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
  };

  module.exports.destoryListing = async (req, res) => {
      let { id } = req.params;
      let deletedListing = await Listing.findById(id);

      if (deletedListing) {
        if (deletedListing.reviews?.length) {
          await Review.deleteMany({ _id: { $in: deletedListing.reviews } });
        }
        await Listing.findByIdAndDelete(id);
      }

      req.flash("success", "Listing Deleted!");
      res.redirect("/listings");
    };

    



// GET /listings?category=Mountains
// module.exports.category("/listings", async (req, res) => {
//   const { category } = req.query;
//   let allListings;

//   if (category) {
//     allListings = await Listing.find({ category });
//   } else {
//     allListings = await Listing.find({});
//   }

//   res.render("listings/index", { allListings });
// });
