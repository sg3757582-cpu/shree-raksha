
console.log("Shree Raksha Backend Initialized");

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCdhsovt6UQtNbBPzV3yMdI8csKGOfRxSw",
  authDomain: "shree-raksha-f45e2.firebaseapp.com",
  projectId: "shree-raksha-f45e2",
  storageBucket: "shree-raksha-f45e2.firebasestorage.app",
  messagingSenderId: "295584080076",
  appId: "1:295584080076:web:4380713ad5ac281650e269"
};

try {
    // Initialize Firebase (Compat Version)
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    const db = firebase.firestore();
    const auth = firebase.auth();

    // Global Function to log SOS
    window.logSOS = async function(lat, lon) {
        console.log("Logging SOS event to backend...");
        
        const user = auth.currentUser;
        let logData = {
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            status: "Active",
            device: navigator.userAgent
        };

        if (lat !== null && lon !== null) {
            logData.location = {
                latitude: lat,
                longitude: lon
            };
        } else {
            logData.location = "Permission Denied / Unavailable";
        }

        // If user is logged in, attach their profile info
        if (user) {
            logData.userId = user.uid;
            logData.userEmail = user.email;
            
            try {
                const userDoc = await db.collection("users").doc(user.uid).get();
                if (userDoc.exists) {
                    const userData = userDoc.data();
                    logData.userName = userData.name;
                    logData.userPhone = userData.phone;
                }
            } catch (err) {
                console.error("Error fetching user profile for log:", err);
            }
        }
        
        db.collection("sos_logs").add(logData)
        .then((docRef) => {
            console.log("✅ SOS Logged! ID:", docRef.id);
        })
        .catch((error) => {
            console.error("❌ Backend Error:", error);
            alert("Safety Log Error: " + error.message);
        });
    };

    // Global Function to fetch Safety Tips
    window.getSafetyTips = async function() {
        try {
            const snapshot = await db.collection("safety_tips").get();
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error("Error fetching tips:", error);
            return [];
        }
    };

    // Export instances
    window.db = db;
    window.auth = auth;

} catch (e) {
    console.error("Firebase Initialization Failed:", e);
}
