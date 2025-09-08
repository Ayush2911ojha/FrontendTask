import React from 'react'
import data from '../../public/Data'

const DetailPage = ({ userId }) => {

    const user = data.filter((d) => userId == d.id);
    // console.log("user", user);
    
    return (


        <div>

            <h2>{user[0].name}</h2>
            <p>{user[0].email}</p>
            <p>{user[0].role}</p>

            <div>
                <h2>{user[0].course.title}</h2>
                <h2>{user[0].course.instructor}</h2>
                <h2>{user[0].course.duration}</h2>
                <h2>{user[0].course.category}</h2>
                <h2>{user[0].course.rating}</h2>
                  <h2>{user[0].course.description}</h2>
                
            </div>
        </div>
    )
}

export default DetailPage