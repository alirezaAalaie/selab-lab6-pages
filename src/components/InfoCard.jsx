export default function InfoCard({ title, description, tag }) {
  return (
    <article className="card">
      {tag && <span className="tag">{tag}</span>}
      <h2 className="card-title">{title}</h2>
      <p className="card-description">{description}</p>
    </article>
  );
}
