import React from 'react';
import {Routes,Route} from "react-router-dom"
import SummaryCards from './Components/SummaryCards';
import Transactions from './Components/Transactions';
import RoleSwitch from './Components/RoleSwitch';
import Charts from './Components/Charts';
import Insights from './Components/Insight';
import Filters from './Components/Filters';

const App = () => {
  return (
    <div className='bg-gray-100'>
    <div className='mx-8 my-'>
      {/* <Routes>
        <Route path="/" element={<SummaryCards/>}/>
        <Route path="/transactions" element={<Transactions/>}/>
         <Route path="/role" element={<RoleSwitch/>}/>
      </Routes> */}
      <RoleSwitch/>
      <SummaryCards/>
      <Charts/>
      <Filters/>
      <Transactions/>
      <Insights/>
    </div>
    </div>
  );
}

export default App;
