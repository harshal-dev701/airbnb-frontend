import './App.css';
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home';
import ListingDetails from './pages/ListingDetails';


function App() {
  return (
    <div className="">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id" element={<ListingDetails />} />
      </Routes>

    </div>
  );
}

export default App;
