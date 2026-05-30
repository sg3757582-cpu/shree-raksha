
import firebase_admin
from firebase_admin import credentials
from firebase_admin import firestore

# Note: For a real script, Uday would need a service account key JSON file.
# Since I don't have that, I will provide a JS version that he can run in the browser console
# or a simple instructions on how to add them manually in the Firebase console.

print("To populate safety tips, you can run this in your browser console on the Safety Tips page:")
print("""
const tips = [
    { title: "Trust Your Instincts", description: "If a situation feels wrong, it probably is. Don't hesitate to leave or call for help.", icon: "🧠" },
    { title: "Safe Transportation", description: "Always check the driver's details and vehicle number before boarding a cab or auto.", icon: "🚕" },
    { title: "Digital Safety", description: "Be careful about sharing your real-time location on social media platforms.", icon: "💻" },
    { title: "Pepper Spray", description: "Keep a safety tool like pepper spray easily accessible in your bag.", icon: "🌶️" }
];

tips.forEach(tip => {
    window.db.collection("safety_tips").add(tip)
        .then(doc => console.log("Added tip:", doc.id))
        .catch(err => console.error("Error:", err));
});
""")
