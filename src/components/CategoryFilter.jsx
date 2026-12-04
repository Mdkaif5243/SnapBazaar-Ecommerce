// Module 4 — Category pills, sort dropdown and product count.
const sorts = [
  { value: 'featured', label: 'Featured' },
  { value: 'low', label: 'Price: Low to High' },
  { value: 'high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function CategoryFilter({ categories, active, onCategory, sort, onSort, count, isSearching }) {
  return (
    <section className="filters">
      <div className="pills">
        {categories.map((c) => (
          <button key={c} className={`pill ${active === c ? 'active' : ''}`} onClick={() => onCategory(c)}>{c.replace(/-/g, ' ')}</button>
        ))}
      </div>
      <div className="sort-row">
        <span className="muted">{isSearching ? `${count} ${count === 1 ? 'result' : 'results'} found` : `${count} ${count === 1 ? 'product' : 'products'}`}</span>
        <select value={sort} onChange={(e) => onSort(e.target.value)} aria-label="Sort products">
          {sorts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>
    </section>
  );
}
