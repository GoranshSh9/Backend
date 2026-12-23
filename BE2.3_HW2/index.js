const { initializeDatabase } = require("./db/db.connect");
const Hotel = require("./models/hotel.models");
initializeDatabase();

const newHotel2 = {
  name: "Lake View",
  category: "Mid-Range",
  location: "124 Main Street, Anytown",
  rating: 3.2,
  reviews: [],
  website: "https://lake-view-example.com",
  phoneNumber: "+1234555890",
  checkInTime: "2:00 PM",
  checkOutTime: "12:00 PM",
  amenities: ["Laundry", "Boating"],
  priceRange: "$$$ (31-60)",
  reservationsNeeded: true,
  isParkingAvailable: false,
  isWifiAvailable: true,
  isPoolAvailable: false,
  isSpaAvailable: false,
  isRestaurantAvailable: false,
  photos: ["https://example.com/hotel1-photo1.jpg", "https://example.com/hotel1-photo2.jpg"],
};

const newHotel3 = {
     name: "Sunset Resort",
  category: "Resort",
  location: "12 Main Road, Anytown",
  rating: 4.0,
  reviews: [],
  website: "https://sunset-example.com",
  phoneNumber: "+1299655890",
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",
  amenities: ["Room Service", "Horse riding", "Boating", "Kids Play Area", "Bar"],
  priceRange: "$$$$ (61+)",
  reservationsNeeded: true,
  isParkingAvailable: true,
  isWifiAvailable: true,
  isPoolAvailable: true,
  isSpaAvailable: true,
  isRestaurantAvailable: true,
  photos: ["https://example.com/hotel2-photo1.jpg", "https://example.com/hotel2-photo2.jpg"],
};

async function createHotel(newHotel) {
    try {
        const hotel = new Hotel(newHotel);
        const saveHotel = await hotel.save();
        console.log("New Hotel data:", saveHotel);
    } catch (error) {
        throw error;
    }
}

// createHotel(newHotel3);
// createHotel(newHotel2);

async function allHotels() {
    try {
        const allHotels = await Hotel.find();
        console.log(allHotels);
    } catch (error) {
        throw error;
    }
}
allHotels();

async function readHotelByName(hotelName) {
    try {
        const hotel = await Hotel.findOne({ name: hotelName });
        console.log(hotel);
    } catch (error) {
        throw error;
    }
}
// readHotelByName("Lake View");

async function hotelOffersParking(parkingAvailable) {
    try {
        const hotels = await Hotel.find({ isParkingAvailable: parkingAvailable });
        console.log(hotels);
    } catch (error) {
        throw error;
    }
}
// hotelOffersParking(true);

async function hotelWithRestaurant(restaurantAvailable) {
    try {
        const hotels = await Hotel.find({ isRestaurantAvailable: restaurantAvailable });
        console.log(hotels);
    }   
    catch (error) {
        throw error;
    }
}
// hotelWithRestaurant(true);

async function hotelByCategory(category) {
    try {
        const hotels = await Hotel.find({ category: category });
        console.log(hotels);
    } catch (error) {
        throw error;
    }
}
// hotelByCategory("Mid-Range");

async function byPriceRange(priceRange) {
    try {
        const hotels = await Hotel.find({ priceRange: priceRange });
        console.log(hotels);
    } catch (error) {
        throw error;
    }
}
// byPriceRange("$$$$ (61+)");

async function hotelByRating(rating) {
    try {
        const hotels = await Hotel.find({ rating: rating });
        console.log(hotels);
    } catch (error) {
        throw error;
    }
}
// hotelByRating(4.0);

async function hotelbyPhoneNumber(phoneNumber) {
    try {
        const hotel = await Hotel.findOne({ phoneNumber: phoneNumber });
        console.log(hotel);
    } catch (error) {
        throw error;
    }
}
// hotelbyPhoneNumber("+1234555890");


async function updateHotelCheckOutTime(hotelID, dataToUpdate) {
    try {
        const updatedCheckOut = await Hotel.findByIdAndUpdate(hotelID, dataToUpdate, {new: true});
        console.log("Check-out Time updated succesfully:", updatedCheckOut);
    } catch (error) {
        console.log("Error updating check-out time:", error);
    }
}
// updateHotelCheckOutTime("6b0e3f1afeab65d260cd79a0", { checkOutTime: "11:00 AM" });

async function updateHotelRating(hotelName, dataToUpdate) {
    try {
        const updatedRating = await Hotel.findOneAndUpdate({name: hotelName}, dataToUpdate, {new: true});
        console.log("Hotel rating updated successfully:", updatedRating);
    } catch (error) {
        console.log("Error updating hotel rating", error);
    }
    }
// updateHotelRating("Sunset Resort", { rating: 4.2 });

async function updateHotelPhoneNumber(hotelMobile, dataToUpdate) {
    try {
        const updatedPhoneNumber = await Hotel.findOneAndUpdate({phoneNumber: hotelMobile}, dataToUpdate, {new: true});
        console.log("Hotel phone number updated successfully:", updatedPhoneNumber);
    } catch (error){
        console.log("Error updating hotel phone number:", error);
    }
}
updateHotelPhoneNumber("+1299655890", { phoneNumber: "+1997687392" });

