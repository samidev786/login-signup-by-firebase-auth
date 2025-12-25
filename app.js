function signUp(e){
    e.preventDefault()
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
if(email!="" && password!=""){
const auth = firebase.auth();
auth.createUserWithEmailAndPassword(email,password)
.then((firebaseData)=>{
  Toastify({
  text: "Sign Up Successfull!",
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();

  setTimeout(function(){
    window.location.href = "login.html"
  },2000)
}).catch((err)=>{
 console.log(err)
})
}
else{
    Toastify({
  text: "Enter correct Data!",
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();
}
}

