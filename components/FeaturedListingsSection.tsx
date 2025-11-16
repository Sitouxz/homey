import ListingCard from "./ListingCard";

// Mock data for featured listings
const featuredListings = [
  {
    id: 1,
    title: "Modern Apartment with Pool",
    location: "Miami Beach, Florida",
    price: 120,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070",
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.8,
  },
  {
    id: 2,
    title: "Cozy Mountain Cabin",
    location: "Aspen, Colorado",
    price: 180,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070",
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    rating: 4.9,
  },
  {
    id: 3,
    title: "Beachfront Villa",
    location: "Malibu, California",
    price: 350,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    rating: 4.7,
  },
  {
    id: 4,
    title: "Downtown Loft",
    location: "New York, New York",
    price: 200,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2080",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    rating: 4.6,
  },
  {
    id: 5,
    title: "Luxury Penthouse",
    location: "Los Angeles, California",
    price: 450,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053",
    guests: 6,
    bedrooms: 3,
    bathrooms: 3,
    rating: 5.0,
  },
  {
    id: 6,
    title: "Rustic Farmhouse",
    location: "Napa Valley, California",
    price: 280,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070",
    guests: 10,
    bedrooms: 5,
    bathrooms: 4,
    rating: 4.8,
  },
];

export default function FeaturedListingsSection() {
  return (
    <section className="py-16 md:py-20 bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-textPrimary mb-2">
              Our Featured Homes
            </h2>
            <p className="text-textSecondary">
              Discover handpicked properties for your perfect stay
            </p>
          </div>
          <a
            href="/listings"
            className="mt-4 md:mt-0 text-primary font-semibold hover:text-primary-dark transition-colors"
          >
            View all →
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredListings.map((listing) => (
            <ListingCard
              key={listing.id}
              title={listing.title}
              location={listing.location}
              price={listing.price}
              image={listing.image}
              guests={listing.guests}
              bedrooms={listing.bedrooms}
              bathrooms={listing.bathrooms}
              rating={listing.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

