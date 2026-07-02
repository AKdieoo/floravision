export default function SectionTitle({ children, className = "" }) {
  return (
    <div className={`flex justify-center mb-12 ${className}`}>
      <h2 className="section-title">{children}</h2>
    </div>
  );
}
