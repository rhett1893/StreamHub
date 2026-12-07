
import './App.css'

import { mockStreams } from './data/mockStreams.ts'
import { StreamGrid } from './components/StreamGrid.tsx'

function App() {

  return (
    <>
    <h1>StreamHub</h1>
    <StreamGrid streams={mockStreams} />
    </>
  )
}

export default App
