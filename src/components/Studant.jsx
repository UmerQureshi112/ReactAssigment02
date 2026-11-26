import App from "../App";

const Studant = () => {

  
  let studantsObj = [
    {
      id: 1,
      studantName: "Muhamad umer",
      age: 18,
      course: "Web Development",
      city: "Karachi"  
    },
    
    {
      id: 2,
      studantName: "Sara Ahmed",
      age: 20,
      course: "graphic design",
      city: "Lahore"  
    },
    
    {
      id: 3,
      studantName: "Ahmed Raza",
      age: 19,
      course: "React JS",
      city: "Islamabad"  
    },
    
    {
      id: 4,
      studantName: "Ayesha Malik",
      age: 21,
      course: "Web Development",
      city: "Karachi"  
    }
  ]
  return (
    <div className="body">

   
 <div className="container">
 { studantsObj.map((item, idx)=>{
let random = ("#" + Math.floor(Math.random() * 16222215).toString(16))

   return(
  <div key={idx} className="box">

       <div className="profile">
            <div className="circle" style={{backgroundColor: random}}>  
           <h2>{item.studantName.split(" ").slice(0, 2).map((e)=>e[0].toUpperCase().split('').join())}</h2>
            </div>
    
            <h2>{item.studantName}</h2>
          <p>{item.course}</p>

      </div>
      <div className="hr">
        <hr/>  
      </div>


        <div className="Scoial">
          <div className="flex">
            <p>Age</p>
            <p>{item.age}</p>
          </div>

          <div className="flex">
            <p>City</p>
            <p>{item.city}</p>
          </div>
        </div>

</div>
 )
 })}
     </div>
   </div>
  );
}

export default Studant;
