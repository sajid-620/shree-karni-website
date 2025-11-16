// Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyDu4NodWz0eSH9T9vBGBKBA3PvH8klCNws",
    authDomain: "shreekarniprecastwall.firebaseapp.com",
    projectId: "shreekarniprecastwall",
    storageBucket: "shreekarniprecastwall.firebasestorage.app",
    messagingSenderId: "727082051360",
    appId: "1:727082051360:web:1977045adfbf938ac7d945",
    measurementId: "G-7ZCLDVQFN4"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();


// SIGNUP
function signup() {
    let email = document.getElementById("signupEmail").value;
    let pass = document.getElementById("signupPass").value;

    auth.createUserWithEmailAndPassword(email, pass)
    .then(() => {
        alert("Signup Successful!");
    })
    .catch((e) => {
        alert(e.message);
    });
}


// LOGIN
function login() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;

    auth.signInWithEmailAndPassword(email, pass)
    .then(() => {
        alert("Login Successful!");
    })
    .catch((e) => {
        alert(e.message);
    });
}
