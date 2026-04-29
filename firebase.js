const firebaseConfig = {
  apiKey: "এখানে তোমার API KEY",
  authDomain: "তোমার-project.firebaseapp.com",
  projectId: "তোমার-project-id",
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();