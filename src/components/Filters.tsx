

export default function Filters() {
  return (
    <div className="mb-4">
      <h2 className="h6 text-uppercase text-secondary mb-2 text-start">Filters</h2>
      <div className="d-flex align-items-center gap-2">
        <input
          id="only-favorites"
          className="form-check-input mt-0"
          type="checkbox"
          checked={false}
          onChange={(e) => console.log(e.target.checked)}
        />
        <label className="form-check-label" htmlFor="only-favorites">
          Only favorites
        </label>
      </div>
    </div>
  );
}
