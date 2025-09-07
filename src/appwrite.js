import { Client, Account, ID, Databases, Query } from "appwrite";

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_TABLE_ID; // Rename to COLLECTION_ID
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const ENDPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT; // Fixed typo here

export const client = new Client();

client.setEndpoint(ENDPOINT).setProject(PROJECT_ID);

const database = new Databases(client);

export const updateSearchCount = async (searchTerm, movie) => {
  try {
    // Check if the search term already exists
    const result = await database.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTION_ID,
      queries: [Query.equal("searchTerm", searchTerm)]
    });

    if (result.documents.length > 0) {
      const doc = result.documents[0];

      // Update the existing document
      await database.updateDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTION_ID,
        documentId: doc.$id,
        data: {
          count: doc.count + 1
        }
      });
    } else {
      // Create a new document
      await database.createDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTION_ID,
        documentId: ID.unique(),
        data: {
          searchTerm,
          count: 1,
          movie_id: movie.id,
          poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        }
      });
    }
  } catch (err) {
    console.error(err);
  }
};

export const getTrendingMovies = async () => {
    try {
        const result = await database.listDocuments({
            databaseId: DATABASE_ID,
            collectionId: COLLECTION_ID,
            queries: [Query.limit(5),
                Query.orderDesc('count')
            ]
        })

        return result.documents;
    } catch (err) {
        console.error(err);
    }
}

export const account = new Account(client);
export { ID };
