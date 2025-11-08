import AbsentStudent from "./absentStudent"
import AllStudent from "./allStudent"
import PresentStudent from "./presentStudent"

const TotalStudent=(props)=>{
const {studentList,setStudentList,setStudentTitle,setEditMode,setEditableNote}=props
const toggleList=(student)=>{
    const newNotes=studentList.map((item)=>{
      if(item.id==student.id){
        return{...item,isPresent:!item.isPresent}
      }
      return item
    })
    setStudentList(newNotes)
  }
    return(
<div className="all-students-section">
<AllStudent
studentList={studentList}
setStudentList={setStudentList}
setStudentTitle={setStudentTitle}
setEditMode={setEditMode}
setEditableNote={setEditableNote}
/>
<PresentStudent
toggleList={toggleList}
studentList={studentList}
/>
<AbsentStudent
toggleList={toggleList}
studentList={studentList}
/>
</div>
    )
}
export default TotalStudent;