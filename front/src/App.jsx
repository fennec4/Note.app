import { Route, Routes } from 'react-router'
import Home from './Pages/Home'
import CreatePage from './Pages/CreatePage'
import NoteDetail from './Pages/NoteDetail'
import toast from 'react-hot-toast'

function App() {
  return (
    <div>
      <div data-theme="dim"></div>
      <Routes>
        <Route path='/' element= {<Home/>}/>
        <Route path='/create' element= {<CreatePage/>}/>
        <Route path='/note/:id' element= {<NoteDetail/>}/>
      </Routes>
    </div>
  )
}

export default App