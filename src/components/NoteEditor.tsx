import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Note } from '../lib/supabase';

interface NoteEditorProps {
  note: Note | null;
  onSave: (title: string, content: string) => void;
  onClose: () => void;
}

export function NoteEditor({ note, onSave, onClose }: NoteEditorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [note]);

  const handleSave = () => {
    if (title.trim() || content.trim()) {
      onSave(title, content);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/30 backdrop-blur-xl">
      <div className="flex items-center justify-between p-4 border-b border-slate-800/50">
        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-2xl font-semibold outline-none flex-1 bg-transparent text-white placeholder-slate-600"
          autoFocus
        />
        <button
          onClick={onClose}
          className="ml-4 p-2 hover:bg-slate-800/50 rounded-xl transition-all text-slate-400 hover:text-white border border-slate-700/50"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <textarea
        placeholder="Start writing your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onBlur={handleSave}
        className="flex-1 p-4 outline-none resize-none text-lg bg-transparent text-slate-200 placeholder-slate-600"
      />
    </div>
  );
}
