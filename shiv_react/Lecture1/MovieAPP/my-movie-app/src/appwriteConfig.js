// // src/appwriteConfig.js
// import { Client, Databases ,ID,Query} from "appwrite";
// const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
// const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
// const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;
// const client = new Client()
//   .setEndpoint("https://fra.cloud.appwrite.io/v1")
//   .setProject(PROJECT_ID);


// export const database = new Databases(client);
// // export const account = new Account(client);
// // export const updateSearchCount = async(searchTerm,movie)=>{
// //   // console.log(PROJECT_ID,DATABASE_ID,TABLE_ID)

// //   try {
// //     const result = await database.listDocuments(DATABASE_ID,TABLE_ID,[Query.equal('searchTerm', searchTerm),])
// //      if(result.documents.length > 0) {
// //    const doc = result.documents[0];

// //    await database.updateDocument(DATABASE_ID,TABLE_ID, doc.$id, {
// //     count: doc.count + 1,
// //    })
// //   // 3. If it doesn't, create a new document with the search term and count as 1
// //   } else {
// //    await database.createDocument(DATABASE_ID,TABLE_ID, ID.unique(), {
// //     searchTerm,
// //     count: 1,
// //     imdbID: movie.imdbID,
// //     Poster: movie.Poster,
// //    })
// //   }
// //   } catch (error) {
// //     console.error(error);
    
// //   }
// // }

// export const updateSearchCount = async (searchTerm, movie) => {
//   if (!searchTerm || !movie?.imdbID) {
//     console.warn("searchTerm or movie is empty. Skipping Appwrite update.");
//     return;
//   }

//   try {
//     const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
//       Query.equal("searchTerm", searchTerm),
//     ]);

//     if (result.documents.length > 0) {
//       const doc = result.documents[0];
//       await database.updateDocument(DATABASE_ID, TABLE_ID, doc.$id, {
//         count: (doc.count || 0) + 1,
//       });
//     } else {
//       await database.createDocument(DATABASE_ID, TABLE_ID, ID.unique(), {
//         searchTerm,
//         count: 1,
//         imdbID: movie.imdbID,
//         Poster: movie.Poster || "",
//       });
//     }
//   } catch (error) {
//     console.error("Appwrite updateSearchCount error:", error);
//   }
// };


// export const getTrendingMovies = async () => {
//  try {
//   const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
//     Query.limit(5),
//     Query.orderDesc("count")
//   ])

//   return result.documents;
//  } catch (error) {
//   console.error(error);
//  }
// }

// //src/appwriteConfig.js
// // import { Client, Databases, Account } from "appwrite";

// // const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
// // const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
// // const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;
// // const ENDPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT;



// // export const databases = new Databases(client);
// // export const account = new Account(client);
// // export const updateSearchCount = async()=>{
// //   console.log(PROJECT_ID,DATABASE_ID,TABLE_ID)
// // }

// // export {
// //   PROJECT_ID,
// //   DATABASE_ID,
// //   TABLE_ID
// // };
