// Netlify Function: GET /api/get-projects
// Fetches project data from MongoDB (or returns fallback data)

let cachedClient = null;

async function getMongoClient() {
  if (cachedClient) return cachedClient;

  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  try {
    const { MongoClient } = await import('mongodb');
    const client = new MongoClient(uri);
    await client.connect();
    cachedClient = client;
    return client;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    return null;
  }
}

// Fallback data when DB is not available
const fallbackProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured online marketplace with real-time inventory management, Stripe payment integration, and an AI-powered product recommendation engine.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    category: "Full-Stack",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative project management tool with real-time updates, drag-and-drop task boards, team chat, and comprehensive analytics dashboard.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    category: "Full-Stack",
    tags: ["Next.js", "PostgreSQL", "WebSocket", "Redis"],
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true
  },
  {
    id: 3,
    title: "AI Content Generator",
    description: "An intelligent content creation platform leveraging GPT APIs to generate blog posts, social media content, and marketing copy with custom fine-tuning.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    category: "AI/ML",
    tags: ["Python", "React", "OpenAI", "FastAPI"],
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true
  }
];

export default async function handler(event) {
  // Only allow GET requests
  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const client = await getMongoClient();

    if (client) {
      const db = client.db('portfolio');
      const projects = await db.collection('projects').find({}).toArray();

      if (projects.length > 0) {
        return {
          statusCode: 200,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(projects)
        };
      }
    }

    // Return fallback data if no DB or no data
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fallbackProjects)
    };
  } catch (error) {
    console.error('Error fetching projects:', error);
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fallbackProjects)
    };
  }
}
