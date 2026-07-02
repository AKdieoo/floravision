import SectionTitle from "./SectionTitle";
import PlantCard from "./PlantCard";

const plants = [
  {
    id: 1,
    name: "Aglaonema plant",
    description:
      "The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care",
    price: "300",
    image: "/plant-aglaonema.png",
    featured: false,
  },
  {
    id: 2,
    name: "Plantain Lilies",
    description:
      "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,",
    price: "380",
    image: "/plant-plantain-lilies.png",
    featured: true,
  },
  {
    id: 3,
    name: "Cactus",
    description:
      "It is known for their ability to thrive in arid environments",
    price: "259",
    image: "/plant-cactus.png",
    featured: false,
  },
  {
    id: 4,
    name: "Swiss cheese Plant",
    description:
      "It is a popular tropical houseplant known for its distinctive, perforated leaves",
    price: "400",
    image: "/plant-swiss-cheese.png",
    featured: false,
  },
  {
    id: 5,
    name: "Sansevieria plant",
    description:
      "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: "450",
    image: "/plant-sansevieria.png",
    featured: false,
  },
  {
    id: 6,
    name: "Agave plant",
    description:
      "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.",
    price: "359",
    image: "/plant-agave.png",
    featured: false,
  },
];

export default function TopSellingPlants() {
  return (
    <section className="py-20 px-6 md:px-12" style={{ background: "#0f1f0f" }}>
      <div className="max-w-6xl mx-auto">
        <SectionTitle>Our Top Selling Plants</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map((plant) => (
            <PlantCard key={plant.id} {...plant} />
          ))}
        </div>
      </div>
    </section>
  );
}