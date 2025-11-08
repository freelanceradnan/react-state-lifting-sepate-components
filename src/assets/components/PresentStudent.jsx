const PresentStudent=(props)=>{
const {studentList,toggleList}=props
return(
     <div className="present-students">
    <h2>present students</h2>
    {studentList.filter((student)=>student.isPresent===true).map(student=>(
      <li key={student.id}>
        <span>{student.name}</span>
        <button onClick={()=>toggleList(student)}>accidentaly added</button>
      </li>
    ))}
  </div>
)
}
export default PresentStudent;