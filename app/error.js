"use client";

export default function Error({ retry }) {
  return (
    <main>
      <h1 className="">Something went wrong!</h1>
      <p className="muted">We could not load your expenses. check data/expenses.json for a typo.</p>
      <button className="button" onClick={() => retry()} >
        Try again
      </button>
    </main>
  );
}
