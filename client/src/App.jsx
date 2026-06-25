import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "./api/axios";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
  
    getStudents().then((res) => setStudents(res.data));
  }, []);

  const handleAdd = () => {
    addStudent({ name: "Anurag" }).then((res) => {
      setStudents([...students, res.data]);
    });
  };

  const handleDelete = (id) => {
    deleteStudent(id).then(() => {
      setStudents(students.filter((s) => s.id !== id));
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">CRUD App</h1>
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Student
      </button>
      <ul>
        {students.map((s) => (
          <li key={s.id} className="flex justify-between">
            {s.name}
            <button
              onClick={() => handleDelete(s.id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
