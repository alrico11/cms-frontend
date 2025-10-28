export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>CMS Builder</h1>
      <p>
        Buka <code>/builder</code> untuk mulai edit landing page secara visual.
      </p>
      <p>
        Setelah klik "Save" di editor, data akan disimpan ke Postgres melalui
        backend NestJS.
      </p>
      <p>
        Lalu buka site publik di <code>http://localhost:3001/landing</code>.
      </p>
    </main>
  );
}
