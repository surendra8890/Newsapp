
import './App.css';
import React,{useState} from 'react';
import Navbar from './component/Navbar';
import News2  from './component/News2';
import Newsitem from './component/Newsitem';
import LoadingBar from "react-top-loading-bar";
import{
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";

const App =()=>{
const[progress,setProgress]=useState(0);
  
    return(
      <div>
        <Router basename="/NewsApp2">  <Navbar/>
        <LoadingBar
        color="#f11946"
        height={3}
        progress={progress}
        
      />
        <Switch>
          <Route exact path="/"><News2 setProgress={setProgress}  key="general"pageSize={4} catagary="general"  country="us"/></Route>
          <Route exact path="/business"><News2 setProgress={setProgress}  key="business"pageSize={4} catagary="business"  country="us"/></Route>
          <Route exact path="/entertaiment"><News2 setProgress={setProgress}  key="entertaiment"pageSize={4} catagary="entertaiment"  country="us"/></Route>
          <Route exact path="/sports"><News2 setProgrescd s={setProgress}  key="sports"  pageSize={4} catagary="sports"  country="us"/></Route>
          <Route exact path="/science"><News2 setProgress={setProgress}  key="science"pageSize={4} catagary="science"  country="us"/></Route>
          <Route exact path="/health"><News2 setProgress={setProgress}  key="health"pageSize={4} catagary="health"  country="us"/></Route>
          <Route exact path="technology"><News2 setProgress={setProgress}  key="technology"pageSize={4} catagary="technology"  country="us"/></Route>
        </Switch>
 
 </Router>
      
</div>
    )
  }
export default App;