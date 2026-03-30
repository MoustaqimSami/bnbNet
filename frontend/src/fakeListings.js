// //Reusable constants
// const PROPERTY_TYPE_LABEL = {
//   entire: "Entire home",
//   private: "Private room",
//   shared: "Shared room",
// };

// // Aminity Labels
// const AMENITIES = {
//   wifi: "Wifi",
//   kitchen: "Kitchen",
//   freeParking: "Free parking",
//   washer: "Washer",
//   dryer: "Dryer",
//   heating: "Heating",
//   ac: "Air conditioning",
//   workspace: "Dedicated workspace",
//   hotTub: "Hot tub",
//   gym: "Gym",
//   pool: "Pool",
//   petFriendly: "Pet-friendly",
//   breakfast: "Breakfast included",
//   tv: "TV",
//   dishwasher: "Dishwasher",
//   elevator: "Elevator",
//   fireplace: "Fireplace",
//   balcony: "Balcony / patio",
//   lakeAccess: "Lake access",
//   beachAccess: "Beach access",
// };

// // List of Aminities
// const ALL_AMENITIES = [
//   AMENITIES.wifi,
//   AMENITIES.kitchen,
//   AMENITIES.freeParking,
//   AMENITIES.washer,
//   AMENITIES.dryer,
//   AMENITIES.heating,
//   AMENITIES.ac,
//   AMENITIES.workspace,
//   AMENITIES.hotTub,
//   AMENITIES.gym,
//   AMENITIES.pool,
//   AMENITIES.petFriendly,
//   AMENITIES.breakfast,
//   AMENITIES.tv,
//   AMENITIES.dishwasher,
//   AMENITIES.elevator,
//   AMENITIES.fireplace,
//   AMENITIES.balcony,
//   AMENITIES.lakeAccess,
//   AMENITIES.beachAccess,
// ];

// // Primary database
// const baseListings = [
//   {
//     id: 1,
//     title: "Villa Village",
//     city: "Calgary",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 4,
//     guestsMax: 6,
//     beds: 5,
//     bedrooms: 3,
//     baths: 3,
//     amenitiesFull: ALL_AMENITIES.slice(0, 13),
//     rating: 5.0,
//     reviews: 77,
//     pricePerNight: 325,
//     images: [
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//     ],
//     imageUrl:
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//     unavailableDates: ["2025-12-24", "2025-12-25", "2025-12-31", "2026-01-01"],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 2,
//     title: "Skyline Loft",
//     city: "Calgary",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 2,
//     guestsMax: 3,
//     beds: 2,
//     bedrooms: 1,
//     baths: 1,
//     amenitiesFull: ALL_AMENITIES.slice(2, 14),
//     rating: 4.9,
//     reviews: 54,
//     pricePerNight: 210,
//     images: [
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//     ],
//     imageUrl:
//       "https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg",
//     unavailableDates: ["2025-11-20", "2025-11-21", "2025-12-05"],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 3,
//     title: "Cozy Cabin",
//     city: "Canmore",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 2,
//     guestsMax: 4,
//     beds: 3,
//     bedrooms: 2,
//     baths: 2,
//     amenitiesFull: ALL_AMENITIES.slice(4, 16),
//     rating: 4.8,
//     reviews: 89,
//     pricePerNight: 260,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     unavailableDates: ["2025-11-20", "2025-11-21", "2025-12-05"],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 4,
//     title: "Modern Retreat",
//     city: "Edmonton",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 3,
//     guestsMax: 5,
//     beds: 3,
//     bedrooms: 2,
//     baths: 2,
//     amenitiesFull: ALL_AMENITIES.slice(1, 12),
//     rating: 4.9,
//     reviews: 102,
//     pricePerNight: 285,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     unavailableDates: ["2025-11-20", "2025-11-21", "2025-12-05"],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 5,
//     title: "Urban Studio",
//     city: "Vancouver",
//     region: "British Columbia",
//     country: "Canada",
//     type: "private",
//     guestsMin: 1,
//     guestsMax: 2,
//     beds: 1,
//     bedrooms: 1,
//     baths: 1,
//     amenitiesFull: ALL_AMENITIES.slice(3, 14),
//     rating: 4.7,
//     reviews: 63,
//     pricePerNight: 195,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//     unavailableDates: ["2025-11-20", "2025-11-21", "2025-12-05"],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 6,
//     title: "Lakeview Lodge",
//     city: "Kelowna",
//     region: "British Columbia",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 4,
//     guestsMax: 8,
//     beds: 5,
//     bedrooms: 4,
//     baths: 3,
//     amenitiesFull: ALL_AMENITIES.slice(0, 15),
//     rating: 4.9,
//     reviews: 130,
//     pricePerNight: 340,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1",
//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-08",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 7,
//     title: "Riverside Escape",
//     city: "Calgary",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 3,
//     guestsMax: 6,
//     beds: 4,
//     bedrooms: 3,
//     baths: 2,
//     amenitiesFull: ALL_AMENITIES.slice(5, 18),
//     rating: 4.8,
//     reviews: 74,
//     pricePerNight: 295,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-m edia-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-08",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 8,
//     title: "Luxury Condo",
//     city: "Toronto",
//     region: "Ontario",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 2,
//     guestsMax: 4,
//     beds: 2,
//     bedrooms: 2,
//     baths: 2,
//     amenitiesFull: ALL_AMENITIES.slice(0, 20),
//     rating: 5.0,
//     reviews: 98,
//     pricePerNight: 360,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//       "https://dynamic-m edia-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1",
//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-08",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 9,
//     title: "Downtown Suite",
//     city: "Montreal",
//     region: "Quebec",
//     country: "Canada",
//     type: "private",
//     guestsMin: 1,
//     guestsMax: 2,
//     beds: 1,
//     bedrooms: 1,
//     baths: 1,
//     amenitiesFull: ALL_AMENITIES.slice(4, 15),
//     rating: 4.6,
//     reviews: 48,
//     pricePerNight: 180,
//     images: [
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//     ],
//     imageUrl:
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",

//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-08",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 10,
//     title: "Mountain View Chalet",
//     city: "Banff",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 4,
//     guestsMax: 7,
//     beds: 4,
//     bedrooms: 3,
//     baths: 3,
//     amenitiesFull: ALL_AMENITIES.slice(0, 18),
//     rating: 4.9,
//     reviews: 140,
//     pricePerNight: 390,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 11,
//     title: "Forest Haven",
//     city: "Canmore",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 2,
//     guestsMax: 5,
//     beds: 3,
//     bedrooms: 2,
//     baths: 2,
//     amenitiesFull: ALL_AMENITIES.slice(3, 17),
//     rating: 4.8,
//     reviews: 82,
//     pricePerNight: 270,
//     images: [
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//     ],
//     imageUrl:
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",

//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 12,
//     title: "Stylish Penthouse",
//     city: "Vancouver",
//     region: "British Columbia",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 2,
//     guestsMax: 4,
//     beds: 2,
//     bedrooms: 2,
//     baths: 2,
//     amenitiesFull: ALL_AMENITIES.slice(1, 15),
//     rating: 4.9,
//     reviews: 91,
//     pricePerNight: 380,
//     images: [
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//     ],
//     imageUrl:
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",

//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 13,
//     title: "Beachside Getaway",
//     city: "Victoria",
//     region: "British Columbia",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 2,
//     guestsMax: 6,
//     beds: 3,
//     bedrooms: 2,
//     baths: 2,
//     amenitiesFull: ALL_AMENITIES.slice(6, 20),
//     rating: 4.7,
//     reviews: 67,
//     pricePerNight: 310,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 14,
//     title: "Garden Cottage",
//     city: "Calgary",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 2,
//     guestsMax: 3,
//     beds: 2,
//     bedrooms: 1,
//     baths: 1,
//     amenitiesFull: ALL_AMENITIES.slice(5, 16),
//     rating: 4.6,
//     reviews: 59,
//     pricePerNight: 220,
//     images: [
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//     ],
//     imageUrl:
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",

//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 15,
//     title: "Rustic Barn Stay",
//     city: "Okotoks",
//     region: "Alberta",
//     country: "Canada",
//     type: "shared",
//     guestsMin: 1,
//     guestsMax: 4,
//     beds: 4,
//     bedrooms: 2,
//     baths: 1,
//     amenitiesFull: ALL_AMENITIES.slice(7, 19),
//     rating: 4.5,
//     reviews: 39,
//     pricePerNight: 150,
//     images: [
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//     ],
//     imageUrl:
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",

//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 16,
//     title: "Sunset Ridge House",
//     city: "Edmonton",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 3,
//     guestsMax: 7,
//     beds: 4,
//     bedrooms: 3,
//     baths: 3,
//     amenitiesFull: ALL_AMENITIES.slice(2, 17),
//     rating: 4.8,
//     reviews: 88,
//     pricePerNight: 305,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 17,
//     title: "CityLight Apartment",
//     city: "Toronto",
//     region: "Ontario",
//     country: "Canada",
//     type: "private",
//     guestsMin: 1,
//     guestsMax: 2,
//     beds: 1,
//     bedrooms: 1,
//     baths: 1,
//     amenitiesFull: ALL_AMENITIES.slice(4, 13),
//     rating: 4.7,
//     reviews: 72,
//     pricePerNight: 215,
//     images: [
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//     ],
//     imageUrl:
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",

//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 18,
//     title: "Peak Summit Cabin",
//     city: "Banff",
//     region: "Alberta",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 2,
//     guestsMax: 5,
//     beds: 3,
//     bedrooms: 2,
//     baths: 2,
//     amenitiesFull: ALL_AMENITIES.slice(0, 14),
//     rating: 4.9,
//     reviews: 120,
//     pricePerNight: 345,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 19,
//     title: "Serenity Stay",
//     city: "Calgary",
//     region: "Alberta",
//     country: "Canada",
//     type: "shared",
//     guestsMin: 1,
//     guestsMax: 3,
//     beds: 3,
//     bedrooms: 2,
//     baths: 1,
//     amenitiesFull: ALL_AMENITIES.slice(6, 18),
//     rating: 4.4,
//     reviews: 33,
//     pricePerNight: 140,
//     images: [
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//     ],
//     imageUrl:
//       "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067",
//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
//   {
//     id: 20,
//     title: "Executive Condo",
//     city: "Montreal",
//     region: "Quebec",
//     country: "Canada",
//     type: "entire",
//     guestsMin: 2,
//     guestsMax: 4,
//     beds: 2,
//     bedrooms: 2,
//     baths: 2,
//     amenitiesFull: ALL_AMENITIES.slice(1, 13),
//     rating: 4.8,
//     reviews: 95,
//     pricePerNight: 330,
//     images: [
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     ],
//     imageUrl:
//       "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1",
//     unavailableDates: [
//       "2025-11-20",
//       "2025-11-21",
//       "2025-12-06",
//       "2025-12-07",
//       "2025-12-09",
//       "2025-12-11",
//       "2025-12-12",
//     ],
//     description:
//       "Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.",
//   },
// ];

// // fakeReviews.js

// export const REVIEWS_DB = [
//   {
//     listingId: 1,
//     reviews: [
//       {
//         id: 1,
//         name: "Sarah Johnson",
//         avatar: "https://randomuser.me/api/portraits/women/45.jpg",
//         rating: 5,
//         date: "Jan 2025",
//         comment:
//           "Beautiful place, spotless clean, and the host was incredibly friendly. We felt at home the entire stay.",
//       },
//       {
//         id: 2,
//         name: "Lucas Martin",
//         avatar: "https://randomuser.me/api/portraits/men/22.jpg",
//         rating: 4,
//         date: "Dec 2024",
//         comment:
//           "Great location and super comfortable beds. Wi-Fi could be a bit faster, but overall a fantastic stay.",
//       },
//       {
//         id: 3,
//         name: "Emily Carter",
//         avatar: "https://randomuser.me/api/portraits/women/29.jpg",
//         rating: 5,
//         date: "Oct 2024",
//         comment:
//           "Loved the quiet neighbourhood and the fully equipped kitchen. Perfect for our weekend trip.",
//       },
//     ],
//   },
//   {
//     listingId: 2,
//     reviews: [
//       {
//         id: 1,
//         name: "Michael Lee",
//         avatar: "https://randomuser.me/api/portraits/men/40.jpg",
//         rating: 5,
//         date: "Nov 2024",
//         comment:
//           "One of the best apartments I've stayed in. Modern, super clean, and close to everything.",
//       },
//       {
//         id: 2,
//         name: "Ana Rodríguez",
//         avatar: "https://randomuser.me/api/portraits/women/68.jpg",
//         rating: 4,
//         date: "Sep 2024",
//         comment:
//           "Stylish place with an amazing view. A bit of street noise at night, but earplugs solved it.",
//       },
//     ],
//   },
//   {
//     listingId: 3,
//     reviews: [
//       {
//         id: 1,
//         name: "David Wong",
//         avatar: "https://randomuser.me/api/portraits/men/15.jpg",
//         rating: 5,
//         date: "Aug 2024",
//         comment:
//           "Cozy spot near the river. We loved the terrace and the easy check-in process. Would book again!",
//       },
//       {
//         id: 2,
//         name: "Julia Meyer",
//         avatar: "https://randomuser.me/api/portraits/women/19.jpg",
//         rating: 5,
//         date: "Jul 2024",
//         comment:
//           "Host was super responsive and gave great local recommendations. The place looks exactly like the photos.",
//       },
//       {
//         id: 3,
//         name: "Tom Harris",
//         avatar: "https://randomuser.me/api/portraits/men/7.jpg",
//         rating: 4,
//         date: "Jun 2024",
//         comment:
//           "Very comfortable stay overall. Parking was a little tight, but everything else was perfect.",
//       },
//     ],
//   },
//   {
//     listingId: 4,
//     reviews: [
//       {
//         id: 1,
//         name: "Nora Svensson",
//         avatar: "https://randomuser.me/api/portraits/women/54.jpg",
//         rating: 4,
//         date: "May 2024",
//         comment:
//           "Nice basement suite with everything we needed. Great value for the price.",
//       },
//       {
//         id: 2,
//         name: "James Brown",
//         avatar: "https://randomuser.me/api/portraits/men/31.jpg",
//         rating: 5,
//         date: "Apr 2024",
//         comment:
//           "Very clean, comfortable, and close to transit. Would happily stay again.",
//       },
//     ],
//   },
//   {
//     listingId: 5,
//     reviews: [
//       {
//         id: 1,
//         name: "Olivia Miller",
//         avatar: "https://randomuser.me/api/portraits/women/33.jpg",
//         rating: 5,
//         date: "Mar 2024",
//         comment:
//           "Downtown condo was perfect for our work trip. Reliable Wi-Fi and a quiet building.",
//       },
//       {
//         id: 2,
//         name: "Ravi Patel",
//         avatar: "https://randomuser.me/api/portraits/men/11.jpg",
//         rating: 4,
//         date: "Feb 2024",
//         comment:
//           "Exactly as described. Check-in was smooth and communication was quick.",
//       },
//     ],
//   },
//   {
//     listingId: 6,
//     reviews: [
//       {
//         id: 1,
//         name: "Chloe Laurent",
//         avatar: "https://randomuser.me/api/portraits/women/12.jpg",
//         rating: 5,
//         date: "Jan 2024",
//         comment:
//           "Amazing chalet with a gorgeous mountain view. The fireplace made the evenings really special.",
//       },
//     ],
//   },
//   {
//     listingId: 7,
//     reviews: [
//       {
//         id: 1,
//         name: "Daniel Kim",
//         avatar: "https://randomuser.me/api/portraits/men/18.jpg",
//         rating: 4,
//         date: "Dec 2023",
//         comment:
//           "Great studio close to campus. Small but had everything I needed for a short stay.",
//       },
//     ],
//   },
//   {
//     listingId: 8,
//     reviews: [
//       {
//         id: 1,
//         name: "Isabella Rossi",
//         avatar: "https://randomuser.me/api/portraits/women/60.jpg",
//         rating: 5,
//         date: "Nov 2023",
//         comment:
//           "Spacious family home, kids loved the backyard. Host was very accommodating.",
//       },
//       {
//         id: 2,
//         name: "Mark Thompson",
//         avatar: "https://randomuser.me/api/portraits/men/27.jpg",
//         rating: 5,
//         date: "Oct 2023",
//         comment:
//           "Perfect for our family trip. Fully equipped kitchen and very comfortable beds.",
//       },
//     ],
//   },
//   {
//     listingId: 9,
//     reviews: [
//       {
//         id: 1,
//         name: "Hannah Green",
//         avatar: "https://randomuser.me/api/portraits/women/9.jpg",
//         rating: 4,
//         date: "Sep 2023",
//         comment:
//           "Garden suite was cozy and quiet. Loved having coffee on the little patio in the morning.",
//       },
//     ],
//   },
//   {
//     listingId: 10,
//     reviews: [
//       {
//         id: 1,
//         name: "Alex Garcia",
//         avatar: "https://randomuser.me/api/portraits/men/50.jpg",
//         rating: 5,
//         date: "Aug 2023",
//         comment:
//           "Lakefront cabin is even better in person. We spent most of our time on the deck enjoying the view.",
//       },
//       {
//         id: 2,
//         name: "Sophie Tan",
//         avatar: "https://randomuser.me/api/portraits/women/17.jpg",
//         rating: 5,
//         date: "Jul 2023",
//         comment:
//           "Super peaceful spot. Great place to disconnect and relax for a few days.",
//       },
//     ],
//   },
//   {
//     listingId: 1,
//     reviews: [
//       {
//         id: 11,
//         name: "Sarah Johnson",
//         avatar: "https://randomuser.me/api/portraits/women/45.jpg",
//         rating: 5,
//         date: "Jan 2025",
//         comment:
//           "Beautiful place, spotless clean, and the host was incredibly friendly. We felt at home the entire stay.",
//       },
//       {
//         id: 2,
//         name: "Lucas Martin",
//         avatar: "https://randomuser.me/api/portraits/men/22.jpg",
//         rating: 4,
//         date: "Dec 2024",
//         comment:
//           "Great location and super comfortable beds. Wi-Fi could be a bit faster, but overall a fantastic stay.",
//       },
//       {
//         id: 3,
//         name: "Emily Carter",
//         avatar: "https://randomuser.me/api/portraits/women/29.jpg",
//         rating: 5,
//         date: "Oct 2024",
//         comment:
//           "Loved the quiet neighbourhood and the fully equipped kitchen. Perfect for our weekend trip.",
//       },
//     ],
//   },
//   {
//     listingId: 12,
//     reviews: [
//       {
//         id: 1,
//         name: "Michael Lee",
//         avatar: "https://randomuser.me/api/portraits/men/40.jpg",
//         rating: 5,
//         date: "Nov 2024",
//         comment:
//           "One of the best apartments I've stayed in. Modern, super clean, and close to everything.",
//       },
//       {
//         id: 2,
//         name: "Ana Rodríguez",
//         avatar: "https://randomuser.me/api/portraits/women/68.jpg",
//         rating: 4,
//         date: "Sep 2024",
//         comment:
//           "Stylish place with an amazing view. A bit of street noise at night, but earplugs solved it.",
//       },
//     ],
//   },
//   {
//     listingId: 13,
//     reviews: [
//       {
//         id: 1,
//         name: "David Wong",
//         avatar: "https://randomuser.me/api/portraits/men/15.jpg",
//         rating: 5,
//         date: "Aug 2024",
//         comment:
//           "Cozy spot near the river. We loved the terrace and the easy check-in process. Would book again!",
//       },
//       {
//         id: 2,
//         name: "Julia Meyer",
//         avatar: "https://randomuser.me/api/portraits/women/19.jpg",
//         rating: 5,
//         date: "Jul 2024",
//         comment:
//           "Host was super responsive and gave great local recommendations. The place looks exactly like the photos.",
//       },
//       {
//         id: 3,
//         name: "Tom Harris",
//         avatar: "https://randomuser.me/api/portraits/men/7.jpg",
//         rating: 4,
//         date: "Jun 2024",
//         comment:
//           "Very comfortable stay overall. Parking was a little tight, but everything else was perfect.",
//       },
//     ],
//   },
//   {
//     listingId: 14,
//     reviews: [
//       {
//         id: 1,
//         name: "Nora Svensson",
//         avatar: "https://randomuser.me/api/portraits/women/54.jpg",
//         rating: 4,
//         date: "May 2024",
//         comment:
//           "Nice basement suite with everything we needed. Great value for the price.",
//       },
//       {
//         id: 2,
//         name: "James Brown",
//         avatar: "https://randomuser.me/api/portraits/men/31.jpg",
//         rating: 5,
//         date: "Apr 2024",
//         comment:
//           "Very clean, comfortable, and close to transit. Would happily stay again.",
//       },
//     ],
//   },
//   {
//     listingId: 15,
//     reviews: [
//       {
//         id: 1,
//         name: "Olivia Miller",
//         avatar: "https://randomuser.me/api/portraits/women/33.jpg",
//         rating: 5,
//         date: "Mar 2024",
//         comment:
//           "Downtown condo was perfect for our work trip. Reliable Wi-Fi and a quiet building.",
//       },
//       {
//         id: 2,
//         name: "Ravi Patel",
//         avatar: "https://randomuser.me/api/portraits/men/11.jpg",
//         rating: 4,
//         date: "Feb 2024",
//         comment:
//           "Exactly as described. Check-in was smooth and communication was quick.",
//       },
//     ],
//   },
//   {
//     listingId: 16,
//     reviews: [
//       {
//         id: 1,
//         name: "Chloe Laurent",
//         avatar: "https://randomuser.me/api/portraits/women/12.jpg",
//         rating: 5,
//         date: "Jan 2024",
//         comment:
//           "Amazing chalet with a gorgeous mountain view. The fireplace made the evenings really special.",
//       },
//     ],
//   },
//   {
//     listingId: 17,
//     reviews: [
//       {
//         id: 1,
//         name: "Daniel Kim",
//         avatar: "https://randomuser.me/api/portraits/men/18.jpg",
//         rating: 4,
//         date: "Dec 2023",
//         comment:
//           "Great studio close to campus. Small but had everything I needed for a short stay.",
//       },
//     ],
//   },
//   {
//     listingId: 18,
//     reviews: [
//       {
//         id: 1,
//         name: "Isabella Rossi",
//         avatar: "https://randomuser.me/api/portraits/women/60.jpg",
//         rating: 5,
//         date: "Nov 2023",
//         comment:
//           "Spacious family home, kids loved the backyard. Host was very accommodating.",
//       },
//       {
//         id: 2,
//         name: "Mark Thompson",
//         avatar: "https://randomuser.me/api/portraits/men/27.jpg",
//         rating: 5,
//         date: "Oct 2023",
//         comment:
//           "Perfect for our family trip. Fully equipped kitchen and very comfortable beds.",
//       },
//     ],
//   },
//   {
//     listingId: 19,
//     reviews: [
//       {
//         id: 1,
//         name: "Hannah Green",
//         avatar: "https://randomuser.me/api/portraits/women/9.jpg",
//         rating: 4,
//         date: "Sep 2023",
//         comment:
//           "Garden suite was cozy and quiet. Loved having coffee on the little patio in the morning.",
//       },
//     ],
//   },
//   {
//     listingId: 20,
//     reviews: [
//       {
//         id: 1,
//         name: "Alex Garcia",
//         avatar: "https://randomuser.me/api/portraits/men/50.jpg",
//         rating: 5,
//         date: "Aug 2023",
//         comment:
//           "Lakefront cabin is even better in person. We spent most of our time on the deck enjoying the view.",
//       },
//       {
//         id: 2,
//         name: "Sophie Tan",
//         avatar: "https://randomuser.me/api/portraits/women/17.jpg",
//         rating: 5,
//         date: "Jul 2023",
//         comment:
//           "Super peaceful spot. Great place to disconnect and relax for a few days.",
//       },
//     ],
//   },
// ];

// // Derived fields (meta + amenities string, location, etc.)
// const buildMeta = (listing) => {
//   const { guestsMin, guestsMax, beds, baths, type } = listing;

//   const guestsSegment =
//     guestsMin === guestsMax
//       ? `${guestsMin} guests`
//       : `${guestsMin}–${guestsMax} guests`;

//   const bedsSegment = `${beds} bed${beds > 1 ? "s" : ""}`;
//   const bathsSegment = `${baths} bath${baths > 1 ? "s" : ""}`;

//   const typeLabel = PROPERTY_TYPE_LABEL[type] ?? "Entire place";

//   return `${guestsSegment} · ${typeLabel} · ${bedsSegment} · ${bathsSegment}`;
// };

// const buildAmenitiesText = (listing, maxToShow = 4) => {
//   return listing.amenitiesFull.slice(0, maxToShow).join(" · ");
// };

// // Final listings array used by the app
// export const listings = baseListings.map((listing) => {
//   const typeLabel = PROPERTY_TYPE_LABEL[listing.type] ?? "Entire place";

//   return {
//     ...listing,
//     location: `${typeLabel} in ${listing.city}`,
//     meta: buildMeta(listing),
//     amenities: buildAmenitiesText(listing),
//     price: listing.pricePerNight,
//   };
// });

// // Search / filter API
// export const searchListings = ({
//   // filters
//   priceMin,
//   priceMax,
//   type,
//   minBeds,
//   minBedrooms,
//   minBathrooms,
//   sortBy = "recommended",
// } = {}) => {
//   let results = [...listings];

//   // ---- Filtering ----

//   if (type) {
//     results = results.filter((item) => item.type === type);
//   }

//   if (typeof priceMin === "number") {
//     results = results.filter((item) => item.pricePerNight >= priceMin);
//   }

//   if (typeof priceMax === "number") {
//     results = results.filter((item) => item.pricePerNight <= priceMax);
//   }

//   if (typeof minBeds === "number") {
//     results = results.filter((item) => item.beds >= minBeds);
//   }

//   if (typeof minBedrooms === "number") {
//     results = results.filter((item) => item.bedrooms >= minBedrooms);
//   }

//   if (typeof minBathrooms === "number") {
//     results = results.filter((item) => item.baths >= minBathrooms);
//   }

//   // ---- Sorting ----
//   results.sort((a, b) => {
//     // Recommended: compares rating, then number of reviews, then price
//     if (sortBy === "recommended") {
//       if (b.rating !== a.rating) {
//         return b.rating - a.rating;
//       }
//       if (b.reviews !== a.reviews) {
//         return b.reviews - a.reviews;
//       }
//       return a.pricePerNight - b.pricePerNight;
//     }

//     if (sortBy === "price_asc" || sortBy === "price") {
//       return a.pricePerNight - b.pricePerNight;
//     }

//     if (sortBy === "price_desc") {
//       return b.pricePerNight - a.pricePerNight;
//     }

//     if (sortBy === "rating_desc" || sortBy === "rating") {
//       if (b.rating !== a.rating) {
//         return b.rating - a.rating;
//       }
//       // tie-breaker: more reviews first
//       return b.reviews - a.reviews;
//     }

//     if (sortBy === "reviews_desc" || sortBy === "reviews") {
//       if (b.reviews !== a.reviews) {
//         return b.reviews - a.reviews;
//       }
//       // tie-breaker: higher rating first
//       return b.rating - a.rating;
//     }

//     // fallback: leave order unchanged
//     return 0;
//   });

//   return results;
// };

// export const getListingById = (id) =>
//   listings.find((listing) => listing.id === Number(id));
