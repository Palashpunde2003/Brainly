import { SearchBar } from "../dashboard/ContentSearchBar"
import { MessageCircleQuestionMark, Plus } from "lucide-react"
import { useLayout } from "../../hooks/useLayout"

export default function Topbar() {
  const { openUpload, toggleChat } = useLayout();

  return (
    <div className="flex items-center justify-between px-6 py-4 border-b-2">
      <SearchBar />
      <div className="flex gap-2">
        <button 
        className="flex border-2 p-1.5 rounded-xl"
        onClick={toggleChat}>
          <MessageCircleQuestionMark />
          <span className="text-md pl-1">Ask AI</span>
        </button>
        <button 
        className="flex border-2 p-1.5 rounded-xl"
        onClick={openUpload}>
          <Plus />
          <span className="text-md">Add Content</span>
        </button>
      </div>
    </div>
  )
}
