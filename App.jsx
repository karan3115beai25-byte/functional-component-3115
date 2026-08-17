import students from "./data.js";

function App() {
  return (
    <div>
      <h2>Student Report Table</h2>
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Course</th>
          <th>Marks</th>
          <th>Attendance</th>
          <th>Final Status</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => {
          let status;

          if (student.marks < 50) {
            status = "Fail";
          } else if (
            student.marks > 50 &&
            student.attendance <= 60
          ) {
            status = "Attendance Shortage";
          } else {
            status = "Pass";
          }

          return (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.marks}</td>
              <td>{student.attendance}</td>
              <td>{status}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
    </div>
  );
}

export default App;