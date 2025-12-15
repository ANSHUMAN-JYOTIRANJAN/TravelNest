const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router.route("/").get(wrapAsync(listingController.index)).post(
  isLoggedIn,

  upload.single("listing[image][url]"),
  validateListing,
  wrapAsync(listingController.createlisting)
);
//New  ROUTE
router.get("/new", isLoggedIn, listingController.renderNewform);

//Create Route
router.post(
  "/",
  validateListing,
  isLoggedIn,
  wrapAsync(listingController.createlisting)
);
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))

  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image][url]"),
    validateListing,
    wrapAsync(listingController.updatelisting)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.deletelisting));
//Edit Rute
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.rendereditlisting)
);

module.exports = router;
