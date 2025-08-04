
import './App.css';

import React, { Component } from 'react'
import Navbar from './component/Navbar';
import News from './component/News';
import Newsitem from './component/Newsitem';

export default class App extends Component {
  render() {
    return (
      <div>
         <Navbar />
          <News pagesize={5}/>
         
      </div>
    )
  }
}


 
