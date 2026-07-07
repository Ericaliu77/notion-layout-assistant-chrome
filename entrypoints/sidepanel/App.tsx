function App() {
  return (
    <main className="sidepanel-shell" aria-labelledby="sidepanel-title">
      <header className="sidepanel-header">
        <p className="eyebrow">Preview surface</p>
        <h1 id="sidepanel-title">Formatted Output</h1>
      </header>

      <section className="preview-placeholder" aria-label="Preview placeholder">
        <p>No selection loaded.</p>
      </section>

      <footer className="sidepanel-footer">
        <button type="button" disabled>
          Refresh
        </button>
        <button type="button" disabled>
          Copy
        </button>
      </footer>
    </main>
  );
}

export default App;
