document.getElementById("forms").addEventListener("submit",function(e){
    e.preventDefault();
    const username=document.getElementById("username").value;
    const password=document.getElementById("password").value;
    const savedUser=JSON.parse(localStorage.getItem("signupData"));
    if(savedUser && username===savedUser.username && password===savedUser.password){
    localStorage.setItem("loggedInUser",username);
    window.location.href="main.html";
    
}else{
    alert("Enter the valid details");
}
});
