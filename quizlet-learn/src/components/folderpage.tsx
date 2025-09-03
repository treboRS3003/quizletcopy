import { Link, useParams } from 'react-router-dom';

export default function GeneratedPage() {
  const { name = '' } = useParams(); // comes from /page/:name
  const title = decodeURIComponent(name);

  return (
    <main className="wrap">
      <h1>{title}</h1>
      <p>
        This page was generated from the input: <code>{title}</code>.
      </p>
      <p> I want to add these links to this template:</p>
      <ol>
        <li>View entire database</li>
        <li>Start new learning</li>
        <li>Continue from last time</li>
    </ol>
      <Link to="/">Back home</Link>
    </main>
  );
}
