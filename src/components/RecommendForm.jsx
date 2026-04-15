import { useCallback, useRef, useState } from "react";
import { recommendCars } from "../api/recommendations";
import styles from "./RecommendForm.module.css";

const BODY_TYPES = ["hatchback", "sedan", "suv", "mpv"];
const FUEL_TYPES = ["any", "petrol", "diesel", "electric", "hybrid"];
const PRIORITIES = [
  { value: "balanced", label: "Balanced" },
  { value: "budget", label: "Lower price (budget)" },
  { value: "fuel", label: "Better fuel efficiency" },
];

function toNumberOrNull(value) {
  if (value == null) return null;
  const trimmed = String(value).trim();
  if (!trimmed) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

function buildPayload(form) {
  const payload = {
    budget: toNumberOrNull(form.budget),
    priority: form.priority || "balanced",
    types: form.bodyType ? [form.bodyType] : [],
  };

  const fuel = (form.fuelType || "any").trim().toLowerCase();
  if (fuel && fuel !== "any") payload.fuel = fuel;

  return payload;
}

export default function RecommendForm() {
  const [form, setForm] = useState({
    budget: "",
    fuelType: "any",
    priority: "balanced",
    bodyType: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);

  const abortRef = useRef(null);

  const onChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }, []);

  const onSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setError("");
      setResults([]);

      const payload = buildPayload(form);

      // Cancel any in-flight request
      abortRef.current?.abort?.();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      try {
        const data = await recommendCars(payload, { signal: controller.signal });
        setResults(Array.isArray(data?.results) ? data.results : []);
      } catch (err) {
        if (err?.name !== "AbortError") setError(err?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [form]
  );

  const bestMatchIndex = results.findIndex((c) => c && c.isFallback === false);
  const showBest = bestMatchIndex >= 0;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Car Recommendation</h1>
        <p className={styles.subtitle}>
          Not sure what to buy? Enter your preferences and we’ll suggest options.
        </p>
      </header>

      <section className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h2 className={styles.cardTitle}>Your preferences</h2>
          <p className={styles.hint}>We’ll return 3 suggestions (including close alternatives).</p>
        </div>

        <form onSubmit={onSubmit}>
          <div className={styles.grid}>
            <div className={styles.field}>
              <div className={styles.labelRow}>
                <span className={styles.label}>Budget (max price)</span>
                <span className={styles.helper}>Optional</span>
              </div>
              <input
                className={styles.control}
                name="budget"
                inputMode="numeric"
                placeholder="e.g. 1500000"
                value={form.budget}
                onChange={onChange}
              />
            </div>

            <div className={styles.field}>
              <div className={styles.labelRow}>
                <span className={styles.label}>Fuel type</span>
                <span className={styles.helper}>Optional</span>
              </div>
              <select className={styles.control} name="fuelType" value={form.fuelType} onChange={onChange}>
                {FUEL_TYPES.map((f) => (
                  <option key={f} value={f}>
                    {f === "any" ? "Any" : f}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <div className={styles.labelRow}>
                <span className={styles.label}>Priority</span>
                <span className={styles.helper}>How to rank</span>
              </div>
              <select className={styles.control} name="priority" value={form.priority} onChange={onChange}>
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <div className={styles.labelRow}>
                <span className={styles.label}>Body type</span>
                <span className={styles.helper}>Optional</span>
              </div>
              <select className={styles.control} name="bodyType" value={form.bodyType} onChange={onChange}>
                <option value="">Any</option>
                {BODY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={`${styles.button} ${styles.primary}`} type="submit" disabled={loading}>
              {loading ? "Finding cars..." : "Recommend"}
            </button>
            <button
              className={styles.button}
              type="button"
              onClick={() => {
                abortRef.current?.abort?.();
                setError("");
                setResults([]);
                setForm({ budget: "", fuelType: "any", priority: "balanced", bodyType: "" });
              }}
              disabled={loading}
            >
              Clear
            </button>
          </div>
        </form>
      </section>

      {error ? (
        <div className={styles.error}>
          <strong>Error:</strong> {error}
        </div>
      ) : null}

      <section className={styles.section}>
        <div className={styles.resultsHeader}>
          <h2 className={styles.resultsTitle}>Results</h2>
          <p className={styles.resultsMeta}>
            {results.length ? `${results.length} shown` : "Submit the form to get recommendations"}
          </p>
        </div>

        {results.length === 0 ? (
          <div className={styles.card}>
            <p className={styles.empty}>No results yet.</p>
          </div>
        ) : (
          <div className={styles.resultList}>
            {results.map((car, idx) => (
              <div
                key={car.id || `${car.name}-${car.type}-${car.price}`}
                className={[
                  styles.resultCard,
                  car.isFallback ? styles.fallbackCard : "",
                  showBest && car.isFallback === false && idx === bestMatchIndex ? styles.bestMatch : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <div className={styles.resultRow}>
                  <div>
                    <div className={styles.carName}>{car.name}</div>
                    <div className={styles.carMeta}>
                      {car.type} • {car.fuel}
                    </div>
                  </div>
                  <div>
                    <div className={styles.price}>{Number(car.price).toLocaleString()}</div>
                    <div className={styles.score}>
                      score: {typeof car.score === "number" ? car.score.toFixed(3) : "-"}
                    </div>
                  </div>
                </div>

                {showBest && car.isFallback === false && idx === bestMatchIndex ? (
                  <span className={styles.bestTag}>Best match</span>
                ) : null}
                {car.isFallback ? <span className={styles.fallbackTag}>Fallback</span> : null}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

