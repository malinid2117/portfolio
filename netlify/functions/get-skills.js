// Netlify Function: GET /api/get-skills
// Fetches skills data from MongoDB (or returns fallback data)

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

const fallbackSkills = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", level: 95 },
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 93 }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express", level: 88 },
      { name: "Python", level: 82 },
      { name: "GraphQL", level: 78 }
    ]
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", level: 88 },
      { name: "PostgreSQL", level: 85 },
      { name: "Firebase", level: 80 }
    ]
  }
];

export default async function handler(event) {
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
      const skills = await db.collection('skills').find({}).toArray();

      if (skills.length > 0) {
        return {
          statusCode: 200,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(skills)
        };
      }
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fallbackSkills)
    };
  } catch (error) {
    console.error('Error fetching skills:', error);
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fallbackSkills)
    };
  }
}
