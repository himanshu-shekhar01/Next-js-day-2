// "use client"
// import { useState,useEffect } from "react";
import fs from "fs/promises"
export default function Home() {
  // const [count, setcount] = useState(0)
  console.log("hello india")
  let data = fs.readFile(".gitignore");
  data.then(e=>{
    console.log(e.toString());
  })
  //we cannot do this if this is client side component
  return (

    <div className="text-center">
      <h1 >I am component </h1>
      {/* <button className="text-green-400 border-2 border-green-400 rounded-md p-2 hover:bg-green-400 hover:text-white duration-200" onClick={() => setcount(count + 1)}>Click me</button> */}
    </div>
  );
}

//throwing error because it is server component jabki usestate kaa use karne ke liye ise client component bnaana padegaa

//means yaha par aapka saara system pehle server pe chalegaa then make html then sent to client

// aisa karne ki jaroorat hume tab padti hai jab hume voh kaam karne hote hai jo sirf client component me hote hai 

//then aap utne portion ko baahar nikaallo and useclient se use karlo 

//we already use server component in starting 


//it is full stack framework 

