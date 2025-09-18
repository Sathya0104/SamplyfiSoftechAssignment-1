import { useEffect, useState } from 'react'
import Spinner from './components/Spinner'
import UserCard from './components/UserCard'
import './App.css'


const App = () => {
  const [usersData, setUserData]=useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    //Assigning API URL
      const apiUrl="https://jsonplaceholder.typicode.com/users"
    //Assigning Options 
      const options={
        method:'GET'}
        //Fetching data using try and catch method 
      const fetchedData = async () => {
        try {
                const response = await fetch(apiUrl, options)
                  const data = await response.json()
                  console.log(data)
                  //Updating user data by using setter function
                  setUserData(data)
                   //Updating spinner by using setter function
                  setLoading(false)
        } catch (err) {
          console.log("Fetch error:", err.message)
        }
      }
      fetchedData()
      
  },[])
    return(
      <>
        <div className='app-container p-5 pt-1'>
             {
              loading ? <Spinner/> : usersData.map(eachUser => <UserCard userDetails={eachUser} key={eachUser.id}/>)
            }
        </div>  
      </>)
    
}

export default App