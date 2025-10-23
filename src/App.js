import logo from './logo.svg';
import './App.css';
import DrawHeader from './draw-header/DrawHeader';
import AboutUs from './about-us/AboutUs';
import MembersList from './members-list/MembersList';
import Footer from './footer/Footer';
import SpinButton from './spinbutton/SpinButton';
import React from 'react';
function App() {
  const [winner, setWinner] = React.useState(null);
  const members  = [
    {name: "Alice", city: "New York", id: 1},
    {name: "Bob", city: "Los Angeles", id: 2},
    {name: "Charlie", city: "Chicago", id: 3},
    {name: "Diana", city: "Houston", id: 4},
    {name: "Ethan", city: "Phoenix", id: 5},
    {name: "Fiona", city: "Philadelphia", id: 6},
    {name: "George", city: "San Antonio", id: 7},
    {name: "Hannah", city: "San Diego", id: 8},
    {name: "Ian", city: "Dallas", id: 9},
    {name: "Jane", city: "San Jose", id: 10},
    {name: "Kevin", city: "Austin", id: 11},
    {name: "Laura", city: "Jacksonville", id: 12},
    {name: "Mike", city: "Fort Worth", id: 13},
    {name: "Nina", city: "Columbus", id: 14},
    {name: "Oscar", city: "Charlotte", id: 15},
    {name: "Paula", city: "San Francisco", id: 16},
    {name: "Quinn", city: "Indianapolis", id: 17},
    {name: "Rachel", city: "Seattle", id: 18},
    {name: "Sam", city: "Denver", id: 19},
    {name: "Tina", city: "Washington", id: 20},
    {name: "Uma", city: "Boston", id: 21},
    {name: "Victor", city: "El Paso", id: 22},
    {name: "Wendy", city: "Nashville", id: 23},
    {name: "Xander", city: "Detroit", id: 24},
    {name: "Yara", city: "Oklahoma City", id: 25},
    {name: "Zack", city: "Portland", id: 26},
    {name: "Amy", city: "Las Vegas", id: 27},
    {name: "Brian", city: "Memphis", id: 28},
    {name: "Cathy", city: "Louisville", id: 29},
    {name: "David", city: "Baltimore", id: 30},
    {name: "Eva", city: "Milwaukee", id: 31},
    {name: "Frank", city: "Albuquerque", id: 32},
    {name: "Grace", city: "Tucson", id: 33},
    {name: "Henry", city: "Fresno", id: 34},
    {name: "Isla", city: "Sacramento", id: 35},
    {name: "Jack", city: "Kansas City", id: 36},
    {name: "Kathy", city: "Long Beach", id: 37},
    {name: "Liam", city: "Mesa", id: 38},
    {name: "Mia", city: "Atlanta", id: 39},
    {name: "Noah", city: "Colorado Springs", id: 40},
]
  return (
    <div className="App">
      <DrawHeader />
      <div className="app-body">
        {/* <AboutUs /> */}
        {winner ?<h1 style={{textAlign:'center'}}>winner is {winner}</h1> :<h1 style={{textAlign:'center'}}>&nbsp;</h1>}<h1 style={{textAlign:'center'}}>&nbsp;</h1>
        <MembersList members={members}  />
        <SpinButton members={members} setWinner={setWinner}/>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
