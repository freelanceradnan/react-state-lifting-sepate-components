import { useState } from "react";
import './App.css'
import FormSection from "./assets/components/formSection";
import TotalStudent from "./assets/components/totalStudent";
function App(){
const [studentTitle,setStudentTitle]=useState("")
const [studentList,setStudentList]=useState([])
const [editMode,setEditMode]=useState(false)
const [editableNote,setEditableNote]=useState(null)
  return (
   <>
<FormSection
setStudentTitle={setStudentTitle}
studentTitle={studentTitle}
setStudentList={setStudentList}
studentList={studentList}
editableNote={editableNote}
setEditableNote={setEditableNote}
setEditMode={setEditMode}
editMode={editMode}
/>
<TotalStudent
studentList={studentList}
setStudentList={setStudentList}
setStudentTitle={setStudentTitle}
setEditMode={setEditMode}
setEditableNote={setEditableNote}
/>

   </>
  )
}
export default App
