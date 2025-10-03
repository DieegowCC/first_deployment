import Aurora from './components/Aurora';
import './App.css'

function App() {

  return (
    <>
      <Aurora
        colorStops={["#09f", "#01f", "#90f"]}
        blend={0.5}
        amplitude={1.0}
        speed={0.5}
      />
      <h1>Hello</h1>
    </>
  )
}

export default App
