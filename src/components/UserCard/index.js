import './index.css'
const UserCard = (props) => {
    const {userDetails} =props
    //Destructuring User Details from props
    const { name, username, email, phone, website, address, company } = userDetails 
    // Destructuring address object
    const addr = `${address.street}, ${address.suite}, ${address.city} ${address.zipcode}`

    //rendering jsx 
    return(
        <>
       <div className='userCard-container m-4'>
        <div className='card mb-4 p-3 mt-0'>
          {/* image container imported avatar from dicebea*/}
          <div className='img-container'>
            <img src={`https://api.dicebear.com/6.x/avataaars/svg?seed=${username}`} alt={username} className="card-img-top" style={{height:200, objectFit:"cover"}} />
                 
          </div>
          {/* user Details container */}
          <div className='details-container p-2'>
                <h3 className="card-title">{name}</h3>
                <p className="mb-1"><strong>Email:</strong> {email}</p>
                <p className="mb-1"><strong>Phone:</strong> {phone}</p>
                <p className="mb-1"><strong>Website:</strong> {website}</p>
                <p className="mb-1"><strong>Company:</strong> {company.name}</p>
                <p className="mb-0"><strong>Address:</strong> {addr}</p>
          </div>
        </div>
      </div>
        </>
    )

}

export default UserCard