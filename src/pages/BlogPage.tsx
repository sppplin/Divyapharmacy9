import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, User, Tag, Share2 } from 'lucide-react';

const BLOGS = [
  {
    id: 1,
    title: "The Ancient Secret to Radiant Skin: Kumkumadi Oil",
    content: `
      <p>Kumkumadi oil, often referred to as a 'miraculous elixir', is one of the most celebrated formulations in Ayurveda for skincare. This precious oil is a complex blend of 26 natural ingredients, with Saffron (Kumkuma) being the primary component.</p>
      
      <h3>The Power of Saffron</h3>
      <p>Saffron is known for its skin-brightening properties. It helps in reducing pigmentation, dark spots, and evening out the skin tone. When combined with other herbs like Sandalwood, Manjistha, and Licorice, it creates a potent formula that nourishes the skin from within.</p>
      
      <h3>How to Use</h3>
      <p>For best results, apply 3-4 drops of Kumkumadi oil on a clean face at night. Gently massage in upward strokes until fully absorbed. Leave it on overnight to let the herbs work their magic while you sleep.</p>
      
      <h3>Benefits</h3>
      <ul>
        <li>Improves skin texture and complexion</li>
        <li>Reduces dark circles and signs of aging</li>
        <li>Provides a natural, healthy glow</li>
        <li>Hydrates and nourishes deep skin layers</li>
      </ul>
    `,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=1974&auto=format&fit=crop",
    date: "OCTOBER 12, 2023",
    category: "SKINCARE",
    author: "Dr. Anjali Sharma"
  },
  {
    id: 2,
    title: "5 Ayurvedic Herbs to Boost Your Immunity This Winter",
    content: `
      <p>As the temperature drops, our body's natural defenses often need an extra boost. Ayurveda offers a wealth of botanical treasures that have been used for centuries to strengthen the immune system (Ojas).</p>
      
      <h3>1. Ashwagandha</h3>
      <p>Known as the 'Prince of Herbs', Ashwagandha is a powerful adaptogen that helps the body manage stress and supports overall vitality.</p>
      
      <h3>2. Giloy (Guduchi)</h3>
      <p>Often called 'Amrita' or the nectar of immortality, Giloy is a potent immuno-modulator that helps in detoxifying the body and fighting infections.</p>
      
      <h3>3. Tulsi (Holy Basil)</h3>
      <p>Tulsi is revered for its respiratory support and anti-microbial properties. A simple Tulsi tea can work wonders for your immunity.</p>
      
      <h3>4. Amla (Indian Gooseberry)</h3>
      <p>One of the richest sources of Vitamin C, Amla is essential for building a strong immune response and promoting longevity.</p>
      
      <h3>5. Turmeric (Haridra)</h3>
      <p>The golden spice contains curcumin, which has powerful anti-inflammatory and antioxidant effects.</p>
    `,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop",
    date: "OCTOBER 08, 2023",
    category: "WELLNESS",
    author: "Vaidya Suresh Kumar"
  },
  {
    id: 3,
    title: "Understanding Your Dosha: A Beginner's Guide",
    content: `
      <p>Ayurveda teaches us that every individual is a unique combination of the five elements: Space, Air, Fire, Water, and Earth. These elements manifest in the body as three fundamental energies or Doshas: Vata, Pitta, and Kapha.</p>
      
      <h3>Vata (Air & Space)</h3>
      <p>Vata governs movement in the body. People with a dominant Vata tend to be creative, energetic, and thin-built, but can be prone to anxiety and dry skin when out of balance.</p>
      
      <h3>Pitta (Fire & Water)</h3>
      <p>Pitta governs metabolism and transformation. Pitta types are often intelligent, determined, and have a strong digestion, but may struggle with irritability and inflammation.</p>
      
      <h3>Kapha (Earth & Water)</h3>
      <p>Kapha governs structure and lubrication. Kapha types are typically calm, loving, and strong, but can be prone to lethargy and weight gain when imbalanced.</p>
      
      <h3>Finding Balance</h3>
      <p>The goal of Ayurveda is to maintain the unique balance of these Doshas through diet, lifestyle, and herbal support tailored to your specific constitution (Prakriti).</p>
    `,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1920&auto=format&fit=crop",
    date: "SEPTEMBER 28, 2023",
    category: "AYURVEDA 101",
    author: "Dr. Meera Iyer"
  }
];

export default function BlogPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = BLOGS.find(b => b.id === Number(id));

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-light">Article not found</h2>
          <button onClick={() => navigate('/')} className="text-brand-gold hover:underline">Return Home</button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white min-h-screen pb-20"
    >
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <img 
          src={blog.image} 
          alt={blog.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-4xl px-6 text-center text-white space-y-6">
            <motion.span 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-[12px] tracking-[0.4em] font-bold uppercase"
            >
              {blog.category}
            </motion.span>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif leading-tight"
            >
              {blog.title}
            </motion.h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-20 relative z-10">
        <div className="bg-white p-8 md:p-12 shadow-xl luxury-border">
          {/* Meta Info */}
          <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-gray-100 mb-8">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2 text-[11px] tracking-widest text-gray-400 uppercase">
                <Calendar size={14} className="text-brand-gold" />
                <span>{blog.date}</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] tracking-widest text-gray-400 uppercase">
                <User size={14} className="text-brand-gold" />
                <span>{blog.author}</span>
              </div>
            </div>
            <button className="flex items-center space-x-2 text-[11px] tracking-widest text-brand-dark hover:text-brand-gold transition-colors uppercase font-bold">
              <Share2 size={14} />
              <span>Share Article</span>
            </button>
          </div>

          {/* Content */}
          <div 
            className="prose prose-lg max-w-none text-gray-600 leading-relaxed tracking-wide blog-content"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Footer */}
          <div className="mt-16 pt-8 border-t border-gray-100 flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-[12px] tracking-widest font-bold text-brand-dark hover:text-brand-gold transition-colors uppercase"
            >
              <ArrowLeft size={16} />
              <span>Back to Guide</span>
            </button>
            <div className="flex items-center space-x-2">
              <Tag size={14} className="text-brand-gold" />
              <span className="text-[11px] tracking-widest text-gray-400 uppercase">{blog.category}</span>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .blog-content h3 {
          font-family: serif;
          color: #1a1a1a;
          font-size: 1.5rem;
          margin-top: 2rem;
          margin-bottom: 1rem;
          letter-spacing: 0.05em;
        }
        .blog-content p {
          margin-bottom: 1.5rem;
        }
        .blog-content ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .blog-content li {
          margin-bottom: 0.5rem;
        }
      `}} />
    </motion.div>
  );
}
