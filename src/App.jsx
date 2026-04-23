import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  PlusCircle, 
  ArrowLeft, 
  Save, 
  Eye, 
  Clock, 
  User, 
  ChevronRight,
  ShieldCheck,
  ExternalLink,
  Archive,
  Menu,
  X,
  Lock,
  ShoppingCart,
  Sparkles,
  Info,
  Coffee,
  Briefcase,
  Home,
  Shirt,
  Leaf,
  Bed
} from 'lucide-react';

const App = () => {
  // --- STATE MANAGEMENT ---
  const [view, setView] = useState('home');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [footerClicks, setFooterClicks] = useState(0);
  
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "The Architecture of a Quiet Room",
      date: "2024-03-20",
      excerpt: "Designing physical spaces that mirror the minimalism of our digital sanctuaries.",
      content: "Minimalism is not just about what you remove; it is about what you allow to remain. In a quiet room, every texture speaks. The grain of the wood, the weave of the linen, and the soft refraction of light against a plaster wall.\n\nWe believe that the tools we surround ourselves with should possess this same quiet dignity. Below are curated elements that bring this philosophy into your physical reality.",
      category: "Bedroom",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000",
      products: [
        { name: "Minimalist Linen Throw", price: "$45.00", link: "#", image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400" },
        { name: "Warm LED Reading Lamp", price: "$89.00", link: "#", image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=400" }
      ]
    },
    {
      id: 2,
      title: "Ergonomics of the Modern Web",
      date: "2024-03-10",
      excerpt: "How monochromatic scales and generous whitespace contribute to ocular health.",
      content: "Readability and legibility are the cornerstones of ergonomic web design. The system adheres to specific typographic metrics to ensure that the 'archival' nature of the site does not hinder the consumption of information.\n\nA base font size of 16px or larger is mandatory to prevent squinting. Consistent left-alignment is used to provide a reliable vertical anchor for the eye, reducing cognitive load during the scanning process.",
      category: "Office",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1000",
      products: []
    },
    {
      id: 3,
      title: "The Ritual of Morning Coffee",
      date: "2024-03-25",
      excerpt: "Elevating the mundane through intentional ceramics and slow brewing.",
      content: "There is a profound silence in the early morning kitchen. The steam rising from a handmade ceramic mug is a visual meditation. By slowing down our morning rituals, we set a tempo of intentionality for the remainder of the day.",
      category: "Kitchen",
      readTime: "4 min",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=1000",
      products: [
        { name: "Stone Pour-Over Set", price: "$62.00", link: "#", image: "https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?auto=format&fit=crop&q=80&w=400" }
      ]
    }
  ]);
  
  const categories = [
    { name: 'All', icon: <Archive size={14} /> },
    { name: 'Office', icon: <Briefcase size={14} /> },
    { name: 'Kitchen', icon: <Coffee size={14} /> },
    { name: 'Bedroom', icon: <Bed size={14} /> },
    { name: 'Home', icon: <Home size={14} /> },
    { name: 'Fashion', icon: <Shirt size={14} /> },
    { name: 'Garden', icon: <Leaf size={14} /> }
  ];

  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  const [selectedPost, setSelectedPost] = useState(null);

  // --- ADMIN & FORM STATE ---
  const [githubToken, setGithubToken] = useState('');
  const [repoName, setRepoName] = useState('archive-data');
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'General' });
  const [isSaving, setIsSaving] = useState(false);

  // --- HIDDEN ACCESS ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setView('admin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleFooterSecret = () => {
    const newCount = footerClicks + 1;
    if (newCount >= 3) {
      setView('admin');
      setFooterClicks(0);
    } else {
      setFooterClicks(newCount);
      setTimeout(() => setFooterClicks(0), 2000);
    }
  };

  // --- ACTIONS ---
  const openPost = (post) => {
    setSelectedPost(post);
    setView('post');
    window.scrollTo(0, 0);
  };

  const handleSavePost = async () => {
    if (!githubToken) return;
    setIsSaving(true);
    setTimeout(() => {
      const createdPost = {
        ...newPost,
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        excerpt: newPost.content.substring(0, 100) + "...",
        readTime: "3 min",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=1000",
        products: []
      };
      setPosts([createdPost, ...posts]);
      setIsSaving(false);
      setView('home');
      setNewPost({ title: '', content: '', category: 'General' });
    }, 1500);
  };

  // --- SUB-COMPONENTS ---

  const Navigation = () => (
    <nav className="sticky top-0 z-50 bg-[#FBF7F1]/80 backdrop-blur-md border-b border-[#E6DDD2] px-6 py-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <div 
            className="flex items-center gap-3 cursor-pointer group -ml-2" 
            onClick={() => {setView('home'); setActiveCategory('All');}}
          >
            {/* The Badge Wrapper */}
            <div 
              className="flex items-center justify-center transition-all duration-500 group-hover:opacity-80"
            >
              <img 
                src="/logo3.png" 
                alt="Logo" 
                className="w-12 h-12 object-contain" // Adjusted size for a clean look
              />
            </div>
            
            <h1 className="text-xl font-serif italic text-neutral-800">
              Cozy Archive
              {view === 'about' && (
                <span className="font-sans text-xs uppercase tracking-widest text-neutral-400 ml-2"> (About)</span>
              )}
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-8 text-[#8D8276] text-[10px] uppercase tracking-[0.2em] font-bold">
            <button onClick={() => setView('home')} className={`hover:text-[#5C554E] transition-colors ${view === 'home' ? 'text-[#5C554E]' : ''}`}>Archive</button>
            <button onClick={() => setView('about')} className={`hover:text-[#5C554E] transition-colors ${view === 'about' ? 'text-[#5C554E]' : ''}`}>About</button>
            <button className="hover:text-[#5C554E] transition-colors">Contact</button>
          </div>

          <button className="md:hidden text-[#5C554E]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {view === 'home' && (
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pt-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.name 
                    ? 'bg-[#5C554E] text-white shadow-lg shadow-[#5C554E]/20' 
                    : 'text-[#8D8276] hover:bg-[#F7F1E8] hover:text-[#5C554E]'
                }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#FBF7F1] border-b border-[#E6DDD2] p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <button onClick={() => {setView('home'); setIsMenuOpen(false)}} className="text-left text-[#5C554E] py-2">Archive</button>
          <button onClick={() => {setView('about'); setIsMenuOpen(false)}} className="text-left text-[#5C554E] py-2">About</button>
        </div>
      )}
    </nav>
  );

  const Footer = () => (
    <footer className="bg-[#F7F1E8] border-t border-[#E6DDD2] mt-20 py-20 px-6 text-center text-[#8D8276]">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="flex justify-center gap-10 opacity-40">
           <Sparkles size={20} />
           <Info size={20} />
           <Archive size={20} />
        </div>
        <div className="space-y-4">
          <p className="text-sm tracking-[0.3em] uppercase font-bold text-[#5C554E]">The Cozy Archive</p>
          <p className="text-xs italic opacity-70 max-w-md mx-auto leading-relaxed">
            As an Amazon Associate, we earn from qualifying purchases. This helps maintain our sanctuary and ocular-friendly research.
          </p>
        </div>
        
        <div className="pt-8 flex justify-center gap-4">
           <div className="w-1.5 h-1.5 rounded-full bg-[#E6DDD2]"></div>
           <div 
            onClick={handleFooterSecret}
            className="w-1.5 h-1.5 rounded-full bg-[#D5C8BA] transition-all hover:scale-150 active:scale-90 cursor-pointer"
           ></div>
           <div className="w-1.5 h-1.5 rounded-full bg-[#C9BEB1]"></div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-[#FBF7F1] text-[#4A443F] font-sans selection:bg-[#E6DDD2]">
      <Navigation />

      <main className="max-w-5xl mx-auto px-6 py-12">
        {view === 'home' && (
          <div className="space-y-20 animate-in fade-in zoom-in-95 duration-1000">
            <header className="max-w-3xl">
              <div className="flex items-center gap-3 text-[#A99B8D] mb-6 animate-pulse">
                <Sparkles size={18} />
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold">
                  {activeCategory === 'All' ? 'Latest Curations' : `${activeCategory} Collection`}
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-serif text-[#3D3833] leading-[1.1] mb-8">
                {activeCategory === 'All' ? (
                  <>Curation for a <br/><span className="italic text-[#8D8276]">Slower World.</span></>
                ) : (
                  <>Refining the <br/><span className="italic text-[#8D8276]">{activeCategory} Space.</span></>
                )}
              </h1>
              <p className="text-[#8D8276] text-xl leading-relaxed font-light max-w-xl">
                Exploring the intersection of function and peace within the {activeCategory.toLowerCase()} landscape.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {filteredPosts.length > 0 ? filteredPosts.map((post) => (
                <article 
                  key={post.id} 
                  className="group cursor-pointer flex flex-col space-y-6 animate-in slide-in-from-bottom-4 duration-500"
                  onClick={() => openPost(post)}
                >
                  <div className="relative overflow-hidden rounded-3xl aspect-[4/3] bg-[#E6DDD2]">
                    <img src={post.image} alt={post.title} className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FBF7F1]/20 to-transparent"></div>
                  </div>
                  <div className="space-y-4 px-2">
                    <div className="flex items-center gap-3 text-[#A99B8D] uppercase text-[10px] tracking-widest font-bold">
                      <span>{post.category}</span>
                      <span className="w-1 h-1 bg-[#D5C8BA] rounded-full"></span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="text-3xl font-serif text-[#3D3833] group-hover:text-[#8D8276] transition-colors leading-snug">{post.title}</h2>
                    <p className="text-[#6B6259] leading-relaxed font-light line-clamp-2">{post.excerpt}</p>
                  </div>
                </article>
              )) : (
                <div className="col-span-full py-20 text-center space-y-4 border-2 border-dashed border-[#E6DDD2] rounded-[3rem]">
                   <Archive size={40} className="mx-auto text-[#D5C8BA] opacity-50" />
                   <p className="font-serif text-[#8D8276]">The {activeCategory} archive is currently being curated.</p>
                   <button onClick={() => setActiveCategory('All')} className="text-xs uppercase tracking-widest font-bold text-[#5C554E] hover:underline">View all entries</button>
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'about' && (
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <header className="mb-16 text-center space-y-6">
              <h1 className="text-5xl md:text-6xl font-serif text-[#3D3833]">Our Story</h1>
              <div className="w-12 h-px bg-[#D5C8BA] mx-auto"></div>
            </header>
            <div className="space-y-12">
              <section className="grid md:grid-cols-2 gap-12 items-center">
                <img src="https://images.unsplash.com/photo-1516533075015-a3838414c3ca?auto=format&fit=crop&q=80&w=800" className="rounded-3xl grayscale-[20%] opacity-90 shadow-xl shadow-[#E6DDD2]/20" alt="Workspace" />
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif text-[#3D3833]">The Zen Sanctuary</h3>
                  <p className="text-[#6B6259] leading-relaxed font-light">The Cozy Archive was born from a realization: the internet is too loud. We share information without visual aggression.</p>
                </div>
              </section>
              <section className="bg-[#F7F1E8] rounded-3xl p-10 space-y-6 border border-[#E6DDD2]">
                <h3 className="text-2xl font-serif text-[#3D3833] flex items-center gap-3"><ShoppingCart size={24} className="text-[#A99B8D]" /> Support the Archive</h3>
                <p className="text-[#6B6259] leading-relaxed font-light">When you click our curated links and make a purchase on Amazon, we receive a small commission at no extra cost to you.</p>
              </section>
            </div>
          </div>
        )}

        {view === 'post' && selectedPost && (
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            <button onClick={() => setView('home')} className="flex items-center gap-2 text-[#8D8276] hover:text-[#5C554E] mb-12 transition-colors uppercase text-[10px] tracking-[0.3em] font-bold">
              <ArrowLeft size={14} /> Back to Archive
            </button>
            <header className="mb-12 space-y-8">
              <div className="flex items-center gap-4 text-[#A99B8D] uppercase text-[10px] tracking-widest font-bold">
                <span>{selectedPost.date}</span>
                <span className="w-1 h-1 bg-[#D5C8BA] rounded-full"></span>
                <span>{selectedPost.category}</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-serif text-[#3D3833] leading-[1.1]">{selectedPost.title}</h1>
              <img src={selectedPost.image} className="w-full h-96 object-cover rounded-3xl opacity-90" alt={selectedPost.title} />
            </header>
            <article className="prose prose-stone max-w-none">
              {selectedPost.content.split('\n\n').map((para, i) => (
                <p key={i} className="text-[#4A443F] text-xl leading-[1.8] mb-8 font-light">{para}</p>
              ))}
            </article>
            {selectedPost.products?.map((product, idx) => (
              <div key={idx} className="bg-white border border-[#E6DDD2] rounded-3xl p-4 flex gap-6 items-center mb-6">
                <img src={product.image} className="w-24 h-24 object-cover rounded-xl" alt={product.name} />
                <div className="flex-1">
                  <h5 className="font-serif text-[#3D3833] text-lg">{product.name}</h5>
                  <span className="text-[#8D8276] font-bold">{product.price}</span>
                </div>
                <button className="bg-[#5C554E] text-white px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest">Shop</button>
              </div>
            ))}
          </div>
        )}

        {view === 'admin' && (
          <div className="max-w-4xl mx-auto animate-in zoom-in-95 duration-500">
            <div className="mb-12 flex justify-between items-center">
               <button onClick={() => setView('home')} className="text-[#8D8276] hover:text-[#3D3833] flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                  <ArrowLeft size={16} /> Exit Sanctuary Control
               </button>
               <div className="flex items-center gap-2 text-[#A99B8D] text-xs font-bold uppercase tracking-widest bg-white px-4 py-2 rounded-full border border-[#E6DDD2]">
                 <Lock size={14} /> Encrypted Session
               </div>
            </div>

            <div className="bg-white border border-[#E6DDD2] rounded-3xl p-10 shadow-sm space-y-10">
              <header className="border-b border-[#F7F1E8] pb-10">
                <h2 className="text-3xl font-serif text-[#3D3833]">Archive Entry Console</h2>
              </header>
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-[#A99B8D] mb-2 tracking-widest">Title</label>
                    <input type="text" className="w-full text-xl font-serif border-b border-[#E6DDD2] focus:border-[#A99B8D] focus:ring-0 py-2" value={newPost.title} onChange={(e) => setNewPost({...newPost, title: e.target.value})} placeholder="Meditation title..." />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-[#A99B8D] mb-2 tracking-widest">Auth Token</label>
                    <input type="password" className="w-full bg-[#F7F1E8]/50 rounded-lg px-4 py-2 text-sm" value={githubToken} onChange={(e) => setGithubToken(e.target.value)} placeholder="ghp_..." />
                  </div>
                </div>
                <div className="space-y-6">
                  <label className="block text-[10px] uppercase font-bold text-[#A99B8D] mb-2 tracking-widest">Transcription</label>
                  <textarea className="w-full h-64 bg-[#FBF7F1] rounded-2xl p-6 text-sm resize-none" value={newPost.content} onChange={(e) => setNewPost({...newPost, content: e.target.value})} placeholder="Content body..." />
                </div>
              </div>
              <div className="flex justify-end pt-6">
                <button onClick={handleSavePost} disabled={isSaving || !githubToken} className="bg-[#5C554E] hover:bg-[#3D3833] text-white px-12 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all disabled:opacity-30 flex items-center gap-3">
                  {isSaving ? "Syncing..." : <><Save size={18} /> Publish</>}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;