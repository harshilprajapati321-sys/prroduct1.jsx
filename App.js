import logo from './logo.svg';
import './App.css';
import Form1 from './comp/Form1';
import list from './comp/list';
import Abc from './comp/Abc';
import Counter from './comp/Counter';
import Todo2 from'./comp/Todo2';
import Table from'./comp/Table';
import Card from'./comp/Card';
import { useState } from 'react';
import Timer from './comp/Timer';
import Timer2 from './comp/Timer2';
import Timer3 from './comp/Timer3';
import Api from './comp/Api';
import Counter1 from './comp/Counter1';
import Timer4 from './comp/Timer4';
import Todo4 from './comp/Todo4';
import Card1 from './comp/Card1';
import Table1 from './comp/Table1';
import Watch from './comp/Watch';
import Todo5 from './comp/Todo5';
import Help from './comp/Help';
import Uncontrolled from './comp/Uncontrolled';
import Uncontrolled1 from './comp/Uncontrolled1';
// import Header from './comp/Header';
import Navbar from './comp/Navbar';
import { BrowserRouter, Routes, Route, Form } from "react-router-dom";
import Navbar1 from './comp/Navbar1';
import Product from './comp/Product';
import Electronic from './comp/Electronic';
import Found from './comp/Found';
import Todo from './comp/Todo';
import Portfolio from './comp/Portfolio';
import Port from './comp/Port';
import Product1 from './comp/Product1';
// import Multi from './comp/Multi';
// import Input5 from './comp/Redux/Input5';
// import Display from './comp/Redux/Display';

// import Form from './comp/Form';




function App() {
  const [state,setState]=useState(true)
  return (
    <div className="app">
      {/* <Form1/> */}

  <Product1/>
      {/* <Form/> */}
      {/* <Header/> */}
      {/* <Todo/> */}
   {/* <Counter/> */}
   {/* <Todo2></Todo2> */ }

  {/* //  <Timer/>
  //  <Timer2/>
  // <Timer3/>
  // <Api/>
   <Counter1/>
  
  // <Todo4/>
  <Watch/> */}
  

{/* <Timer4/> */}
{/* {<Todo5/>} */}
{/* {<Help/>} */}
{/* {
  <Counter1/>
} */}
{/* {
 <Uncontrolled/>
} */}
{/* {
 <Uncontrolled1/>
} */}
{/* <Promp/> */}
 {/* {
  state?<Card/>:<Table/>
 }

 <button onClick={(()=>{setState(true)})}>show Card</button>
 <button onClick={(()=>{setState(true)})}>show Table</button> */}

 {/* <Portfolio/> */}
 {/* <Port/> */}
 {/* <About/>
<Navbar/> */}

{/* // <Portfolio/> */}
{/* <Navbar1/> */}
   {/* <Routes>
  <Route path="/co" element={<Counter/>}/>
  <Route path="card" element={<Card/>}/>
  <Route path="/table" element={<Table/>}/>
  <Route path="/product" element={<Product/>}>
     <Route path="electronic"element={<Electronic/>}/>
    </Route>
    <Route path="*" element={<Found/>}/>
 </Routes> */ }

  {/* <Routes>
        {/* <Route path="/" element={<Home />} /> */}
        {/* <Route path="/about" element={<About />} /> */}
      {/* </Routes> */} */
  {/* <Input5/>
  <Display/>  */}
{/* <Multi/> */}

    </div>
  );
}

export default App;
