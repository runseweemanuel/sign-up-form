
const small = document.querySelector('#small');
const card = document.getElementById('card')
const sign = document.getElementById('sign')
const login = document.getElementById('login')
const password = document.getElementById("password")
const toggleEye = document.getElementById("toggleEye")
const confirmpassword = document.getElementById("confirmpassword")
const eyelash = document.getElementById("eyelash")

small.addEventListener("click", ()=>{
    card.classList.toggle("flipped")
    if(card.classList.contains('flipped')){
        sign.style.display = 'block';
        login.style.display = 'none';
    }else{
        sign.style.display = 'none';
        login.style.display = 'block';
    }
});

toggleEye.onclick =function() {
    if (password.type === "password"){
        password.type = "text";
        toggleEye.classList.remove("fa-eye");
        toggleEye.classList.add("fa-eye-slash");
    }
    else{
        password.type = "password";
        toggleEye.classList.remove("fa-eye-slash");
        toggleEye.classList.add("fa-eye");
    }
};
eyelash.onclick =function() {
    if (confirmpassword.type === "password"){
        confirmpassword.type = "text";
        eyelash.classList.remove("fa-eye");
        eyelash.classList.add("fa-eye-slash");
    }
    else{
        confirmpassword.type = "password";
        eyelash.classList.remove("fa-eye-slash");
        eyelash.classList.add("fa-eye");
    }
};