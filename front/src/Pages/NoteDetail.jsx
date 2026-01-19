import axios from "axios"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { useNavigate, useParams } from "react-router"
import { Link } from "react-router"
import {ArrowLeftIcon, AwardIcon, Trash2Icon } from "lucide-react"


function NoteDetail() {
  const [note,setNote] = useState({})
  const [loading, setloading] = useState(true)
  const [saving, setsaving] = useState(false)

  const navigate = useNavigate()
  const {id} = useParams()
  useEffect(() => {
    const fetchNote = async() => {
      try {
        const res = await axios.get(`http://localhost:3000/${id}`)
        setNote(res.data)
        console.log(res.data)
      } catch (error) {
        console.log("error in fetching note:",error)
        toast.error("Failed to fetch NOte")
      }finally {
        setloading(false)
      }
    }
    fetchNote()
  }, [id])
  
  const handleDelete = async() =>{
    if(!window.confirm("you want to delete this Note ?")) return;

    try {
      await axios.delete(`http://localhost:3000/${id}`)
      toast.success("Note deleted")
      navigate("/")
    } catch (error) {
      console.log("delete error",error)
      toast.error("delete error")
    }
  }
  const handleSave = async() =>{
    if(!note.title.trim() || !note.content.trim()){
      toast.error("Add a title or content")
      return
    }
    setsaving(true)
    try {
      await axios.put(`http://localhost:3000/${id}`,note)
      toast.success("Note updated")
      navigate("/")
    } catch (error) {
      console.log("update error",error)
      toast.error("update error")
    }finally {
      setsaving(false)
    }
  }
  return (
   <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to={"/"} className="btn btn-ghost">
              <ArrowLeftIcon className="size-5"/>
              Back to Notes
            </Link>
            <button className="btn btn-error btn-outline" onClick={handleDelete}>
              <Trash2Icon className="size-5"/>
              Delete
            </button>
          </div>
          <div className="card bg-base-100">
            <div className="card-body">
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input 
                  type="text" 
                  placeholder="Note title"
                  className="input input-bordered"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value})}
                />
              </div>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea 
                  placeholder="Write your note here..."
                  className="textarea textarea-bordered h-32"
                  value={note.content}
                  onChange={(e) => setNote({ ...note, content: e.target.value})}
                />
              </div>
              <div className="card-actions justify-end">
                <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
                  {saving ? "Saving..." : "Saving Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  )
}

export default NoteDetail