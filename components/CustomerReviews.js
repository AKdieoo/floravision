import SectionTitle from "./SectionTitle";
import TestimonialCard from "./TestimonialCard";

const reviews = [
  {
    id: 1,
    name: "Shelly Russel",
    rating: 4.5,
    review: "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
    avatar: "/avatar-shelly.png",
  },
  {
    id: 2,
    name: "Lula Rolfson",
    rating: 4.5,
    review: "Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    avatar: "/avatar-lula.png",
  },
  {
    id: 3,
    name: "Carol Huels",
    rating: 4.5,
    review: "It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!",
    avatar: "/avatar-carol.png",
  },
];

export default function CustomerReviews() {
  return (
    <section className="py-20 px-6 md:px-12" style={{ background: "#0d1d0d" }}>
      <div className="max-w-6xl mx-auto">
        <SectionTitle>Customer Review</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {reviews.map((review) => (
            <TestimonialCard key={review.id} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}