import { PenSquareIcon, Trash2Icon } from "lucide-react"
import { Link } from "react-router"
import { formatDate } from "../lib/utils"
import axios from "axios"
import toast from "react-hot-toast"

const NoteCard = ({note, setNotes}) => {
    const handleDelete = async (e,id) => {
        e.preventDefault()

        if(!window.confirm("you want to delete this Note ?")) return;

        try {
            await axios.delete(`http://localhost:3000/${id}`)
            setNotes((prev) => prev.filter(note => note._id !== id))
            toast.success("Note deleted")            
        } catch (error) {
            console.log("delete error",error)
            toast.error("delete error")
        }
    }
  return (
    <Link to={`/note/${note._id}`} 
    className="card bg-base-200 hover:shadow-lg transition-all 
    duration-200 border-t-4 border-solid border-primary"
    >
        <div className="card-body">
            <h3 className="cart-title text-base-content">{note.title}</h3>
            <p className="text-base-content/70 line-clamp-3">{note.content}</p>
            <div className="card-actions justify-between items-center mt-4">
                <span className="text-sm text-base-content/60">
                    {formatDate( new Date(note.createdAt))}
                </span>
                <div className="flex items-center gap-1">
                    <PenSquareIcon className="size-4"/>
                    <button className="btn btn-ghost btn-xs text-error" onClick={(e) => handleDelete(e,note._id)}>
                        <Trash2Icon className="size-4"/>
                    </button>
                </div>
            </div>
        </div>
    </Link>
  )
}

export default NoteCard