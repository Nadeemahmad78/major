const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: { 
    type: String, 
    required: true ,
  },
  description: String,
  image: {
    url: {
      type: String,
      default: "https://unsplash.com/photos/the-sun-is-setting-over-the-ocean-with-waves-coming-in-hi-Mx_2Wprw",
      set: (v) =>
        v === ""
          ? "https://unsplash.com/photos/the-sun-is-setting-over-the-ocean-with-waves-coming-in-hi-Mx_2Wprw"
          : v,
    },
    filename: {
      type: String,
      default: "listingimage"
    }
  },
  price: Number,
  location: String,
  country: String,
});



const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
