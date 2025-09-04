



import React, { useEffect, useState } from "react";
import axios from "axios";
const API ="http://localhost:4000";

export default function App(){
  // State Variable to store
  const[people,setPeople] = useState([]);
  
  async function load(){
    // Ask backend to give data
    const res = await axios.get(`${API}`);
    setPeople(res.data);
  }

  useEffect(() =>  {
    load();

  },[]);

  // Return 
  return(
    <div style={{fontFamily: "sans-serif",maxWidth: 520,margin: 'auto'}}>
      <h1> List of people</h1>
      
      {people.length === 0 ? (
        <p>No people found</p>
      ) : (
        <ul>
          {people.map(p =>(
            <li key ={p.id}>
              <strong>{p.name}</strong> -age{p.age}

            </li>
          ))}
        </ul>
      )}

      

    </div>
  )
}