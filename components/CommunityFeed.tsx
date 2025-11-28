import React, { useState } from 'react';
import { Post } from '../types';
import { Heart, MessageCircle, Share2, MoreHorizontal, User } from 'lucide-react';

interface CommunityFeedProps {
  abuseType: string;
}

const MOCK_POSTS: Record<string, Post[]> = {
  sexual: [
    { id: '1', author: 'Survivor_Jane', avatar: 'https://picsum.photos/50/50?random=1', content: 'Today marks 1 year since I left. It hasn’t been easy, but the peace I feel now is worth every struggle. You can do it too. 💙', likes: 124, timestamp: '2h ago', tags: ['#Survivor', '#Hope'] },
    { id: '2', author: 'QuietStrength', avatar: 'https://picsum.photos/50/50?random=2', content: 'Does anyone else struggle with flashbacks during work? How do you manage grounding yourself quickly?', likes: 45, timestamp: '5h ago', tags: ['#AdviceNeeded', '#PTSD'] },
  ],
  physical: [
    { id: '3', author: 'FreeBird', avatar: 'https://picsum.photos/50/50?random=3', content: 'I packed my bag today. Just the essentials. I am terrified but I know I have to leave for my kids.', likes: 342, timestamp: '1h ago', tags: ['#Leaving', '#Safety'] },
    { id: '4', author: 'NewDawn', avatar: 'https://picsum.photos/50/50?random=4', content: 'Physical wounds heal, but I am learning to love myself again. Small steps.', likes: 89, timestamp: '8h ago', tags: ['#Healing'] },
  ],
  emotional: [
    { id: '5', author: 'FindingMe', avatar: 'https://picsum.photos/50/50?random=5', content: 'I finally realized that "you are crazy" was gaslighting, not the truth. I trust my reality now.', likes: 210, timestamp: '30m ago', tags: ['#Gaslighting', '#Truth'] },
    { id: '6', author: 'LightSeeker', avatar: 'https://picsum.photos/50/50?random=6', content: 'Setting boundaries feels so uncomfortable, but I did it today. I said NO.', likes: 156, timestamp: '4h ago', tags: ['#Boundaries'] },
  ],
};

const CommunityFeed: React.FC<CommunityFeedProps> = ({ abuseType }) => {
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS[abuseType] || []);
  const [newPost, setNewPost] = useState('');

  const handlePost = () => {
    if (!newPost.trim()) return;
    const post: Post = {
      id: Date.now().toString(),
      author: 'You (Anonymous)',
      avatar: 'https://picsum.photos/50/50?random=99',
      content: newPost,
      likes: 0,
      timestamp: 'Just now',
      tags: ['#Support'],
    };
    setPosts([post, ...posts]);
    setNewPost('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-slate-800">Community Support</h3>
          <p className="text-sm text-slate-500">Connect with others who understand.</p>
        </div>
        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-medium">
          {posts.length} Online
        </span>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6 max-h-[600px]">
        {posts.map((post) => (
          <div key={post.id} className="group">
            <div className="flex gap-4">
              <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">{post.author}</h4>
                    <p className="text-xs text-slate-400">{post.timestamp}</p>
                  </div>
                  <button className="text-slate-300 hover:text-slate-600">
                    <MoreHorizontal size={16} />
                  </button>
                </div>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">{post.content}</p>
                <div className="flex gap-2 mt-2">
                  {post.tags.map(tag => (
                    <span key={tag} className="text-xs text-blue-500 font-medium">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-6 mt-4">
                  <button className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-rose-500 transition-colors">
                    <Heart size={16} /> {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-500 transition-colors">
                    <MessageCircle size={16} /> Reply
                  </button>
                  <button className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-green-500 transition-colors">
                    <Share2 size={16} /> Share
                  </button>
                </div>
              </div>
            </div>
            <div className="h-px bg-slate-50 mt-6 group-last:hidden" />
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
        <div className="relative">
          <input
            type="text"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Share your story safely..."
            className="w-full pl-4 pr-24 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none text-sm"
          />
          <button
            onClick={handlePost}
            className="absolute right-2 top-2 bottom-2 bg-slate-800 hover:bg-slate-900 text-white px-4 rounded-lg text-xs font-medium transition-colors"
          >
            Post
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-center">
          All posts are anonymous and moderated for safety.
        </p>
      </div>
    </div>
  );
};

export default CommunityFeed;
