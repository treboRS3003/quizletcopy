
import './App.css'
import { MainLink } from './components/MainLink'

function App() {


  return (
    <>
      <h1>Home - note need to add a way to add a database easier....</h1>
      <nav style={{ display: 'grid', gap: 8 }}>
        {/* ✅ pass a prop (string) and close the tag */}
        <MainLink to="Git">Learn Git</MainLink>
        <MainLink to="React">Learn React</MainLink>
        <MainLink to="TypeScript">Learn TypeScript</MainLink>
      </nav>
    </>
  );
}
export default App
