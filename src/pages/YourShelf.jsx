import Filter from "../components/svgs/Filter.jsx";
import "../styles/Shelf.css";

// Placeholder data: replace with your real products (e.g. fetched from your API)
const SHELF = [
  { category: "eye", products: [1, 2, 3, 4] },
  { category: "lip", products: [1, 2, 3, 4] },
  { category: "face", products: [1, 2] },
];

function ProductTile({ product }) {
  return (
    <div className="shelf-tile">
      {product.image ? (
        <img src={product.image} alt={product.name} />
      ) : (
        <div className="shelf-tile-placeholder" aria-hidden="true" />
      )}
    </div>
  );
}

export default function Shelf() {
  return (
    <div className="shelf-content">
      <div className="yourshelf-title">
        <p id="yourshelf-your">your&nbsp;</p>
        <p id="yourshelf-shelf">shelf</p>
      </div>

      <div className="shelf-controls">
        <button className="shelf-btn" type="button">
          <Filter />
          <span>filter</span>
        </button>

        <label className="shelf-search">
          <input type="text" placeholder="find your product..." />
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="10" cy="10" r="6" fill="none" stroke="#f8efe6" strokeWidth="2" />
            <path d="M15 15l6 6" stroke="#f8efe6" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </label>

        <button className="shelf-btn shelf-add-btn" type="button">
          <span>add</span>
          <span aria-hidden="true">+</span>
        </button>
      </div>

      <div className="shelf-board">
        {SHELF.map(({ category, products }) => (
          <section className="shelf-row" key={category}>
            <span className="shelf-tag">{category}</span>
            <div className="shelf-items">
              {products.map((p, i) => (
                <ProductTile key={i} product={{ name: `${category} ${p}` }} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
