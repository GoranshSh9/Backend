const { initializeDatabase } = require("./db/db.connect");
const Restaurant = require("./models/restaurant.models");
initializeDatabase();

const newRestaurant = {
  name: "Somi",
  cuisine: ["Greek"],
  location: "11 Main Road, Gem",
  rating: 4.3,
  reviews: [],
  website: "https://somi-example.com",
  phoneNumber: "+1234997390",
  openHours: "Tue-Sun: 11:00 AM - 10:00 PM",
  priceRange: "$$ (11-30)",
  reservationNeeded: false,
  isDeliveryAvailable: true,
  menuUrl: "https://somi-example.com/menu",
  photos: ["https://example.com/somi-photo1.jpg", "https://example.com/somi-photo2.jpg"],
};
const newRestaurant2 = {
  name: "Yo China",
  cuisine: ["Chinese", "Italian"],
  location: "MG Road, Bangalore",
  rating: 3.9,
  reviews: [],
  website: "https://yo-example.com",
  phoneNumber: "+1288997392",
  openHours: "Tue-Sun: 10:00 AM - 11:00 PM",
  priceRange: "$$$ (31-60)",
  reservationNeeded: true,
  isDeliveryAvailable: false,
  menuUrl: "https://yo-example.com/menu",
  photos: ["https://example.com/yo-photo1.jpg", "https://example.com/yo-photo2.jpg", "https://example.com/yo-photo3.jpg"]
};

async function createRestaurant(newRestaurant) {
    try {
        const restaurant = new Restaurant(newRestaurant);
        const saveRestaurant = await restaurant.save();
        console.log("New Restaurant data:", saveRestaurant);
    } catch (error) {
        throw error;
    }
}

// createRestaurant(newRestaurant);
// createRestaurant(newRestaurant2);

async function allRestaurants() {
    try {
        const allRestaurants = await Restaurant.find();
        console.log(allRestaurants);
    } catch (error) {
        throw error;
    }
}
// allRestaurants();

async function readRestaurantByName(restaurantName) {
    try {
        const restaurant = await Restaurant.findOne({ name: restaurantName });
        console.log(restaurant);
    } catch (error) {
        throw error;
    }
}
// readRestaurantByName("New Restaurant");

async function restaurantOffersReservations(reservationsNeeded) {
    try {
        const restaurants = await Restaurant.find({ reservationsNeeded: reservationsNeeded });
        console.log(restaurants);
    } catch (error) {
        throw error;
    }
}
// restaurantOffersReservations(true);

async function restaurantOffersDelivery(deliveryAvailable) {
    try {
        const restaurants = await Restaurant.find({isDeliveryAvailable: deliveryAvailable});
        console.log(restaurants);
    } catch (error) {
        throw error;
    }
}
// restaurantOffersDelivery(true);

async function restaurantByPhoneNumber(phoneNumber) {
    try {
        const restaurant = await Restaurant.findOne({ phoneNumber: phoneNumber });
        console.log(restaurant);
    } catch (error) {
        throw error;
    }
}
// restaurantByPhoneNumber("+1288997392");

async function restaurantByCuisine(cuisine) {
    try {
        const restaurants = await Restaurant.find({ cuisine: cuisine });
        console.log(restaurants);
    } catch (error) {
        throw error;
    }
}
// restaurantByCuisine("Italian");

// BE2.3_HW1
async function updateRestaurant(restaurantId, dataToUpdate) {
    try {
        const updatedRestaurant = await Restaurant.findByIdAndUpdate(restaurantId, dataToUpdate, { new: true });
        console.log("Restaurant updated successfully:", updatedRestaurant);
    } catch (error) {
        console.log("Error updating restaurant:", error);
    }
}
// updateRestaurant("6b0e3bac4363e5fbe8d9a7fc", {rating: 4.1});

async function updateRestaurantName(restName, dataToUpdate) {
    try {
        const updatedRestaurant = await Restaurant.findOneAndUpdate({name: restName}, dataToUpdate, {new: true});
        console.log("Restaurant name updated successfully:", updatedRestaurant);
    } catch (error){
        console.log("Error updating restaurant name:", error);
    }
}

// updateRestaurantName("Somi", {name: "Som Sarovar"});

async function updateRestaurantDelivery(mobile, dataToUpdate) {
    try {
        const updatedRestaurant = await Restaurant.findOneAndUpdate({phoneNumber: mobile}, dataToUpdate, {new: true});
        console.log("Restaurant delivery status updated successfully:", updatedRestaurant);
    } catch (error){
        console.log("Error updating restaurant delivery status:", error);
    }
}
updateRestaurantDelivery("+1288997392", {isDeliveryAvailable: true});