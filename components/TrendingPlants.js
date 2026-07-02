import SectionTitle from "./SectionTitle";

const trendingItems = [
  {
    id: 1,
    title: "For Your Desks Decorations",
    description:
      "I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!",
    price: "599",
    image: "/plant-trending-1.png",
    side: "left", // image on the left, text on the right
  },
  {
    id: 2,
    title: "For Your Desks Decorations",
    description:
      "The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming",
    price: "399",
    image: "/plant-trending-2.png",
    side: "right", // image on the right, text on the left
  },
];

// Figma: 1619 x 526 → ratio 3.0779.. : 1, radius 151px (≈28.7% of height)
const CARD_RATIO = 1619 / 526;

function TrendingCard({ item }) {
  const imageOnLeft = item.side === "left";

  return (
    <div
      className="relative flex items-center gap-6 md:gap-10"
      style={{
        aspectRatio: `${CARD_RATIO}`,
        borderRadius: "min(151px, 28.7%)",
        paddingLeft: "clamp(24px, 4vw, 56px)",
        paddingRight: "clamp(24px, 4vw, 56px)",
        backgroundColor: "rgba(10, 18, 12, 0.42)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderStyle: "solid",
        borderWidth: "1px",
        borderColor: "rgba(255,255,255,0.25)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        overflow: "hidden",
      }}
    >
      {/* Image side */}
      {imageOnLeft && (
        <div className="h-full flex-shrink-0 w-[28%] md:w-[24%] flex items-center justify-center order-1">
          <img
            src={item.image}
            alt={item.title}
            className="h-[88%] w-auto max-w-none object-contain"
          />
        </div>
      )}

      {/* Text */}
      <div className={`flex-1 ${imageOnLeft ? "order-2" : "order-1"} z-10`}>
        <h3 className="text-white font-semibold text-lg md:text-2xl mb-2 md:mb-3">
          {item.title}
        </h3>
        <p
          className="text-xs md:text-sm leading-relaxed mb-3 md:mb-4 max-w-md"
          style={{ color: "#c4d4c4" }}
        >
          {item.description}
        </p>
        <p className="font-bold text-white text-lg md:text-xl mb-4 md:mb-5">
          Rs. {item.price}/-
        </p>
        <div className="flex items-center gap-3">
          <button
            className="px-5 py-2 rounded-lg text-sm transition-opacity hover:opacity-80"
            style={{ border: "1px solid #FFFFFF", color: "#FFFFFF", background: "transparent" }}
          >
            Explore
          </button>
          <button
            className="flex items-center justify-center rounded-lg p-2 transition-opacity hover:opacity-80"
            style={{ border: "1px solid #FFFFFF" }}
            aria-label="Add to cart"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </button>
        </div>
      </div>

      {/* Image side — when on the right instead */}
      {!imageOnLeft && (
        <div className="h-full flex-shrink-0 w-[28%] md:w-[24%] flex items-center justify-center order-2">
          <img
            src={item.image}
            alt={item.title}
            className="h-[88%] w-auto max-w-none object-contain"
          />
        </div>
      )}
    </div>
  );
}

export default function TrendingPlants() {
  return (
    <section className="py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionTitle>Our Trendy plants</SectionTitle>
        <div className="flex flex-col gap-8 md:gap-10 mt-10">
          {trendingItems.map((item) => (
            <TrendingCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}