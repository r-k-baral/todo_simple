
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/navbar'
import Addtsak from './components/addtsak'
import { BrowserRouter, Route, Routes } from 'react-router-dom'


function App() {

 return(
<div>
  <Navbar/>
    <Routes>
      <Route path="/Add-task" element={<Addtsak/>}/>
    </Routes>



</div> 
)
}

export default App
