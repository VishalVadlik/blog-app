import React from 'react';
import Login from './Component/Login';
import AddBlog from './Component/AddBlog';
import Navbar from './Component/Navbar';
import SingleBlog from './Component/SingleBlog';
import Blog from './Component/Blog';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'


function App() {
  return (
   <>
   <Router>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/blog' element={<Blog/>}/>
      <Route path='/addblog' element={<AddBlog/>}/>
      <Route path='/blog/:id' element={<SingleBlog/>}/>
   
    </Routes>
   </Router>
    </>
  );
}

export default App;
