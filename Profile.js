import React, { useState } from "react";


function Profile() {


  const [edit, setEdit] = useState(false);


  const [profile, setProfile] = useState({

    name: "Shruthi",

    email: "shruthi@gmail.com",

    phone: "9876543210",

    address: "Hyderabad"

  });



  const handleChange = (e) => {

    setProfile({

      ...profile,

      [e.target.name]: e.target.value

    });

  };



  return (

    <div className="home">


      <h1>
        👤 My Profile
      </h1>



      <div className="product-card">


        <h2>
          User Details
        </h2>



        <label>
          Name
        </label>

        <br/>

        <input

          type="text"

          name="name"

          value={profile.name}

          disabled={!edit}

          onChange={handleChange}

        />


        <br/><br/>




        <label>
          Email
        </label>

        <br/>

        <input

          type="email"

          name="email"

          value={profile.email}

          disabled={!edit}

          onChange={handleChange}

        />


        <br/><br/>




        <label>
          Phone
        </label>

        <br/>

        <input

          type="text"

          name="phone"

          value={profile.phone}

          disabled={!edit}

          onChange={handleChange}

        />


        <br/><br/>




        <label>
          Address
        </label>

        <br/>


        <textarea

          name="address"

          value={profile.address}

          disabled={!edit}

          onChange={handleChange}

        />



        <br/><br/>




        {

          edit ?

          (

            <button

              onClick={()=>setEdit(false)}

            >

              💾 Save Profile

            </button>

          )


          :

          (

            <button

              onClick={()=>setEdit(true)}

            >

              ✏️ Edit Profile

            </button>

          )

        }



      </div>



    </div>

  );

}


export default Profile;