import { useState, useEffect } from 'react';
import { Plus, Search, LogIn, LogOut, StickyNote } from 'lucide-react';
import { supabase, Note } from './lib/supabase';
import { NoteEditor } from './components/NoteEditor';
import { NotesList } from './components/NotesList';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      fetchNotes();
    } else {
      setNotes([]);
      setSelectedNote(null);
    }
  }, [user]);

  const fetchNotes = async () => {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Error fetching notes:', error);
    } else {
      setNotes(data || []);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert('Check your email for the confirmation link!');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      setEmail('');
      setPassword('');
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const createNewNote = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('notes')
      .insert([{ title: '', content: '', user_id: user.id }])
      .select()
      .single();

    if (error) {
      console.error('Error creating note:', error);
    } else if (data) {
      setNotes([data, ...notes]);
      setSelectedNote(data);
    }
  };

  const saveNote = async (title: string, content: string) => {
    if (!selectedNote) return;

    const { error } = await supabase
      .from('notes')
      .update({ title, content, updated_at: new Date().toISOString() })
      .eq('id', selectedNote.id);

    if (error) {
      console.error('Error saving note:', error);
    } else {
      fetchNotes();
    }
  };

  const deleteNote = async (id: string) => {
    const { error } = await supabase.from('notes').delete().eq('id', id);

    if (error) {
      console.error('Error deleting note:', error);
    } else {
      if (selectedNote?.id === id) {
        setSelectedNote(null);
      }
      fetchNotes();
    }
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>

        <div className="relative bg-slate-900/50 backdrop-blur-xl rounded-3xl shadow-2xl p-8 w-full max-w-md border border-slate-800/50">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full"></div>
              <StickyNote className="relative w-12 h-12 text-cyan-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Notes4U
          </h1>
          <p className="text-center text-slate-400 mb-8 text-sm">
            {isSignUp ? 'Create an account to start taking notes' : 'Sign in to access your notes'}
          </p>
          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 text-white placeholder-slate-500 transition-all"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 text-white placeholder-slate-500 transition-all"
              required
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all font-semibold flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <LogIn className="w-5 h-5" />
              {isSignUp ? 'Sign Up' : 'Sign In'}
            </button>
          </form>
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="w-full mt-4 text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
          >
            {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <header className="bg-slate-900/50 backdrop-blur-xl border-b border-slate-800/50 px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 blur-lg rounded-full"></div>
            <StickyNote className="relative w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
          </div>
          <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Notes4U
          </h1>
        </div>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 px-3 md:px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all border border-slate-700/50"
        >
          <LogOut className="w-4 h-4 md:w-5 md:h-5" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div className={`${selectedNote ? 'hidden md:flex' : 'flex'} w-full md:w-80 bg-slate-900/30 backdrop-blur-xl border-r border-slate-800/50 flex-col`}>
          <div className="p-4 border-b border-slate-800/50 space-y-3">
            <button
              onClick={createNewNote}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-3 rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all flex items-center justify-center gap-2 font-semibold shadow-lg shadow-cyan-500/20"
            >
              <Plus className="w-5 h-5" />
              New Note
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 text-white placeholder-slate-500 transition-all"
              />
            </div>
          </div>
          <NotesList
            notes={filteredNotes}
            selectedNote={selectedNote}
            onSelectNote={setSelectedNote}
            onDeleteNote={deleteNote}
          />
        </div>

        <div className={`${selectedNote ? 'flex' : 'hidden md:flex'} flex-1`}>
          {selectedNote ? (
            <NoteEditor
              note={selectedNote}
              onSave={saveNote}
              onClose={() => setSelectedNote(null)}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-slate-500">
              <div className="text-center px-4">
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-cyan-500/10 blur-2xl rounded-full"></div>
                  <StickyNote className="relative w-16 h-16 mx-auto opacity-30 text-cyan-400" />
                </div>
                <p className="text-lg md:text-xl">Select a note or create a new one</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
