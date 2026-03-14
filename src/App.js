import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/students")
      .then(res => {
        setStudents(res.data);
      })
      .catch(err => {
        console.error(err);
      });
  }, []);

  return (
    <div>

      <h1>Student List</h1>

      {students.length === 0 ? (
        <p>No Students Found</p>
      ) : (
        students.map((s) => (
          <div key={s.id}>
            {s.name} - {s.email} - {s.course}
          </div>
        ))
      )}

    </div>
  );
}

export default App;