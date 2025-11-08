const AbsentStudent=(props)=>{
    const {studentList,toggleList}=props
    return(
        <div className="absent-students">
    <h2>absent student</h2>
     {studentList.filter((student)=>student.isPresent===false).map(student=>(
      <li key={student.id}>
        <span>{student.name}</span>
        <button onClick={()=>toggleList(student)}>accidentaly added</button>
      </li>
    ))}
  </div>
    )
}
export default AbsentStudent