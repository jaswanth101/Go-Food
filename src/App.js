import Home from './screen/home';
import { BrowserRouter, Route,Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './screen/login';



function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/Login' element={<Login/>} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;