import React, { useEffect, useState } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";
import { API_URL } from "./Api_urls";

const Update = () => {


  const navigate = useNavigate();

  const [id, setId] = useState(null);
  const [name2, setName2] = useState("");
  const [password2, setPassword2] = useState("");
  const [thi2, setthi2] = useState(false);


   
  

  useEffect(() => {
    const storedId = localStorage.getItem("ID");
    const storedFirst = localStorage.getItem("name");
    const storedLast = localStorage.getItem("sec");
    const storedChecked = localStorage.getItem("checked");

    setId(storedId);
    setName2(storedFirst || "")
    setPassword2(storedLast || "")
    setthi2(storedChecked === "true")
  }, []);








  const updateData = async (e) => {
    e.preventDefault();

    await axios.put(`${API_URL}/${id}`, {
      firstname: name2,
      secpassword:password2,
      checked: thi2,
    });

    navigate("/about");
  };




  
  return (
    <div>
      <h2>Update Data</h2>

      <form onSubmit={updateData}>
        <input
          type="text"
          value={name2}
          onChange={(e) => setName2(e.target.value)}
          placeholder="First Name"
        />
        <br />

        <input
          type="text"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
          placeholder="Last Name"
        />
        <br />

        <label>
          <input
            type="checkbox"
            checked={thi2}
            onChange={() => setthi2(!thi2)}
          />
          Checked
        </label>

        <br />
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default Update;