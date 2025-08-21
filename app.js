const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

// MongoDB URL
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// Connect to MongoDB
main()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log("Connection Error:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")));


// Root Route
app.get("/", (req, res) => {
  res.send("Hi, I am root");
});

// index Route
app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});


//New Route
app.get("/listings/new",(req, res)=>{
  res.render("listings/new.ejs");

});
// Show Route
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);

  res.render("listings/show.ejs", { listing });
});

// Create Route
app.post("/listings", async (req, res) => {
  const newListing = new Listing(req.body.listing);
  await newListing.save();
  res.redirect("/listings");
});

// Edit Route
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  try {
    const listing = await Listing.findById(id);
    if (!listing) {
      return res.send("Listing not found!");
    }
    res.render("listings/edit.ejs", { listing });
  } catch (err) {
    console.error(err);
    res.send("Invalid ID or error fetching listing.");
  }
});



// Update Route

app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  res.redirect("/listings");
});




//Delete Route
app.delete("/listings/:id", async (req, res) =>{
  let { id } = req.params;
  let deleteListing = await Listing.findByIdAndDelete(id);
  console.log(deleteListing);
  res.redirect("/listings");


});


// Create test listing
//app.get("/testListing", async (req, res) => {
  //let sampleListing = new Listing({
   //title: "My New Villa",
   //description: "By the beach",
   //price: 1200,
   //location: "Calangute, Goa",
   // country: "India",
    //image: {
    //  filename: "villa.jpg",
    // url: "https://example.com/villa.jpg"
   // }
  //});

// await sampleListing.save();
//  console.log("Sample listing saved");
//  res.send("Test listing added successfully");
//});

// Start server
app.listen(8080, () => {
  console.log("Server is listening on port 8080");
});
