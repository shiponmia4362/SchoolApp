// LOGIN
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(async (userCredential) => {
      const uid = userCredential.user.uid;

      const doc = await db.collection("users").doc(uid).get();
      const role = doc.data().role;

      if (role === "admin") window.location = "admin.html";
      else if (role === "teacher") window.location = "teacher.html";
      else window.location = "student.html";
    })
    .catch(err => alert(err.message));
}

// ADD STUDENT
function addStudent() {
  const name = document.getElementById("name").value;
  const studentClass = document.getElementById("class").value;

  db.collection("students").add({
    name,
    class: studentClass
  });

  alert("Student Added");
}

// RESULT
function addResult(studentId) {
  const total = 300;
  db.collection("results").add({
    studentId,
    total,
    grade: "A"
  });
}

// FEE
function payFee(studentId) {
  db.collection("fees").add({
    studentId,
    paid: true
  });
}