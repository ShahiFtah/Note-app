import { Trash2 } from 'lucide-react';
import { Note } from '../lib/supabase';

interface NotesListProps {
  notes: Note[];
  selectedNote: Note | null;
  onSelectNote: (note: Note) => void;
  onDeleteNote: (id: string) => void;
}

export function NotesList({ notes, selectedNote, onSelectNote, onDeleteNote }: NotesListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (diffInHours < 168) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getPreview = (content: string) => {
    return content.slice(0, 60) + (content.length > 60 ? '...' : '');
  };

  return (
    <div className="flex flex-col h-full">
      {notes.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          <p>No notes yet. Create your first note!</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto">
          {notes.map((note) => (
            <div
              key={note.id}
              onClick={() => onSelectNote(note)}
              className={`p-4 border-b cursor-pointer transition-colors group ${
                selectedNote?.id === note.id ? 'bg-blue-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {note.title || 'Untitled Note'}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{getPreview(note.content)}</p>
                  <p className="text-xs text-gray-400 mt-2">{formatDate(note.updated_at)}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteNote(note.id);
                  }}
                  className="ml-2 p-2 opacity-0 group-hover:opacity-100 hover:bg-red-100 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
