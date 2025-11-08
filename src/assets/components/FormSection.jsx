const FormSection=(props)=>{
const {setStudentTitle,studentTitle,studentList,editableNote,setEditableNote,setEditMode,editMode,setStudentList}=props
  const changeHandler = (e) => {
    setStudentTitle(e.target.value);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (studentTitle.trim() === "") {
      return alert(`please enter a valid text`);
    }
    editMode ? updateHandler() : createHandler();
  }
  const createHandler=()=>{
 const newNote={
  id:Date.now()+"",
  name:studentTitle,
  isPresent:undefined,
 }

setStudentList([...studentList, newNote])
}
  const updateHandler=()=>{
  const updateNotes=studentList.map((item)=>{
  if(item.id==editableNote.id){
      return{...item,name:studentTitle}
    }
    return item;
  })
 setStudentList(updateNotes)
 setEditMode(false)
 setEditableNote(null)
 setStudentTitle("")

 }
  return (
    <>
      <div className="student-form-title">student web form</div>
      <form onSubmit={submitHandler}>
        <input type="text" value={studentTitle} onChange={changeHandler} />
        <button type="submit">{editMode ? "update Data" : "add data"}</button>
      </form>
    </>
  );
}
export default FormSection
