
const AllStudent = (props) => {
 const {studentList,setStudentList,setStudentTitle,setEditMode,setEditableNote}=props
 
  const removeHandler = (studentid) => {
    const updateNotes = studentList.filter((item) => item.id !== studentid);
    setStudentList(updateNotes);
  };

  const editHandler = (student) => {
    setEditMode(true);
    setEditableNote(student);
    setStudentTitle(student.name);
  };
  
  const makePresentHandler = (student) => {
    if (student.isPresent !== undefined) {
      return alert(
        `this student also present in ${
          student.isPresent === true ? "present list" : "absent list"
        }`
      );
    }
    const newNotes = studentList.map((item) => {
      if (item.id == student.id) {
        return { ...item, isPresent: true };
      }
      return item;
    });
    setStudentList(newNotes);
  };
  const makeAbsentHandler = (student) => {
    if (student.isPresent !== undefined) {
      return alert(
        `this student also present in ${
          student.isPresent === true ? "present list" : "absent list"
        }`
      );
    }
    const newNotes = studentList.map((item) => {
      if (item.id === student.id) {
        return { ...item, isPresent: false };
      }
      return item;
    });
    setStudentList(newNotes);
  };

  return (
    <div className="all-students">
      <h2>all student</h2>
      {studentList.map((student) => (
        <li key={student.id}>
          <span>{student.name}</span>
          <button onClick={() => editHandler(student)}>edit</button>
          <button onClick={() => removeHandler(student.id)}>delete</button>
          <button onClick={() => makePresentHandler(student)}>
            make present
          </button>
          <button onClick={() => makeAbsentHandler(student)}>
            make absent
          </button>
        </li>
      ))}
    </div>
  );
};
export default AllStudent;
