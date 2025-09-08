import React, { useState } from 'react'
import data from '../../public/Data'
import DetailPage from './DetailPage';
import {useNavigate} from 'react-router-dom'
// 1. List: Show user details (name, email, role) with their course title (via courseId).
const UserDetail = () => {

    const navigate = useNavigate();
    const [detail, setShowDetail] = useState(false);
    const [userId, setUserId] = useState(null)
    const [input, setInput] = useState("")
    const [Search,setSearch] = useState([])
    const ShowDetail = (id) => { 
 
        setShowDetail(prev => !prev)
        setUserId(id)
      console.log("clicked")

    }
    // 2. Search/Filter: Allow filtering users by name or course category.
   
    const handleSubmit = () => { 

    
        if (input.trim() !== "") { 
            console.log("input",input)
            const searchedData = data.filter((d) => d.name.toLowerCase().includes(input.toLowerCase()));
            // console.log("serached data inside if",searchedData)
            setSearch(searchedData)
        }


    }
    console.log("searchData", Search);

    return (
      
        <div>

            <h1>Search info</h1>

            <input type="text" placeholder='Search name or course'
            
                value={input}
                onChange={(e)=>setInput(e.target.value)}
            />
            <button onClick={handleSubmit}>Search</button>

            <div>

                <h2>Searched Student Data</h2>

                {
                    Search.length > 0 ? (Search.map((Student) => { 

                        return <p>

                            {Student.name }

                        </p>
                    })):(<p>No data</p>)
                }
            </div>

            
            { 
                 data && data.length>0?(
            
                    data.map((d) => {
                        return <div onClick={()=>ShowDetail(d.id)} key={d.id}>

                            <h2>{d.name}</h2>
                            <p>{d.email}</p>
                            <p>{d.role}</p>
                            <p>{d.course.title}</p>
                        </div>
             })
            ):(<p>No Data</p>)
            }

            { 
                detail && <DetailPage userId={ userId } />
            }
    </div>
  )
}

export default UserDetail