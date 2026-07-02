export default function TestimonialCard({ name, rating, review, avatar }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "24px",
        borderRadius: "24px",
        backgroundColor: "#1a2e1a",
        border: "1px solid rgba(255,255,255,0.07)",
        minHeight: "280px",
      }}
    >
      {/* Avatar + Name + Stars */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "16px", marginBottom: "24px" }}>

        {/* Avatar — same pattern as Ronnie in HeroBanner */}
        <div
          style={{
            width: "68px",
            height: "68px",
            flex: "0 0 68px",
            borderRadius: "50%",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          <img
            src={avatar}
            alt={name}
            style={{
              width: "150%",
              height: "185%",
              objectFit: "cover",
              objectPosition: "center 0%",
              display: "block",
            }}
          />
        </div>

        {/* Name + Stars */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <p style={{ fontSize: "16px", fontWeight: "700", color: "#FFFFFF", margin: 0 }}>
            {name}
          </p>
          <div style={{ display: "flex", gap: "3px", alignItems: "center" }}>
            {[1, 2, 3, 4, 5].map((i) => {
              const full = i <= Math.floor(rating);
              const half = !full && i === Math.ceil(rating) && rating % 1 !== 0;
              return (
                <span
                  key={i}
                  style={{ position: "relative", display: "inline-block", fontSize: "16px", lineHeight: 1 }}
                >
                  {half ? (
                    <>
                      <span style={{ color: "#2a3f2a" }}>★</span>
                      <span style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        width: "50%",
                        overflow: "hidden",
                        color: "#EFBF04",
                        display: "block",
                      }}>★</span>
                    </>
                  ) : (
                    <span style={{ color: full ? "#EFBF04" : "#2a3f2a" }}>★</span>
                  )}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Review Text */}
      <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#8aab8a", margin: 0 }}>
        {review}
      </p>
    </div>
  );
}