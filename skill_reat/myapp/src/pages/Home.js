import { useState } from "react";

const Home = () => {
    const[edata,setEdata] = useState({
        name:"",
        Amount:"",
        Date:""
    });
    const[fdata,setfdata] =useState({});
    const divya =(e)=>{
        const ename = e.target.name;
        const value = e.target.value;
        setEdata({...edata,[ename]:value})
    }
    const mouse =(e)=>{
    e.preventDefault();
    setfdata(edata)
}
    return (
        <>
        <div style={{display: 'flex',
        flexDirection:"column",
        alignContent:"center",
        justifyContent:'center'} }> 
        <center><h1 style=              
        {{color:'blue',fontFamily:"cursive", backgroundColor:"greenyellow"}}>Tripper App</h1></center>
        {/*where ,when ,how cost*/}
        <hr></hr>
<div className="forms" style={{display: 'flex',
        flexDirection:"column",
        alignContent:"center",
        justifyContent:'center',
        width:'500px'} }>
        <form onSubmit={mouse} style={{display: 'flex',
        flexDirection:"column",
        alignContent:"center",
        justifyContent:'center'} }  >
        <label>Name of the place </label>
        <input type="text" name="name" placeholder="Name of the place" onChange={divya}/>
        <label>Amount</label>
        <input type="text" name="Amount" placeholder="Amount" onChange={divya}/>
        <label>Date</label>
        <input type="text" name="Date" placeholder="Date" onChange={divya}/>
        <button type="submit" className="submit" >Submit</button>
        
        </form>
       
        </div>
        </div>
        <img src="https://source.unsplash.com//780x400"
        <h1>place selected  : {fdata.name} {fdata.Amount} {fdata.Date}</h1>
        </>
    )
  };
  
  export default Home;