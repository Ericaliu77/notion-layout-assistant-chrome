const statusItems = [
  { label: 'Supported pages', value: 'Notion only' },
  { label: 'Primary preview', value: 'Side panel' },
  { label: 'Stored content', value: 'None' },
];

function App() {
  return (
    <main className="popup-shell" aria-labelledby="popup-title">
      <header className="popup-header">
        <div>
          <p className="eyebrow">Selection formatter</p>
          <h1 id="popup-title">Notion Formatting Assistant</h1>
        </div>
        <span className="status-pill">MVP shell</span>
      </header>

      <section className="status-list" aria-label="Extension status">
        {statusItems.map((item) => (
          <div className="status-row" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </section>

      <p className="hint">
        Select content in Notion, then open the side panel to preview formatted output.
      </p>
    </main>
  );
}

export default App;
