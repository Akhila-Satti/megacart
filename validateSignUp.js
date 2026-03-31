document.getElementById("forms").addEventListener("submit",function(e){
    e.preventDefault();
    const username=document.getElementById("username").value;
    const password=document.getElementById("password").value;
    const mobile=document.getElementById("mobile").value;
    const email=document.getElementById("email").value;
    const confirmpassword=document.getElementById("confirmpassword").value;

    const usernameRegex=/^.{6,10}$/;
    const emailRegex=/^[^\s@]+@[^\s@]+[^\s@]+$/;
    const mobileRegex = /^[0-9]{10}$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).+$/;

    if(!usernameRegex.test(username)){
        alert("Username must be 6 to 10 characters");
        return;
    }
    if (!emailRegex.test(email)) {
        alert("Enter valid email");
        return;
    }

    if (!mobileRegex.test(mobile)) {
        alert("Mobile must be exactly 10 digits");
        return;
    }

    if (!passwordRegex.test(password)) {
        alert("Password must contain letters, digits, and special character");
        return;
    }

    if (password !== confirmpassword) {
        alert("Passwords do not match");
        return;
    }
    const userData={
        username:username,
        password:password
    }
    localStorage.setItem("signupData",JSON.stringify(userData));
    window.location.href="main.html";
});
