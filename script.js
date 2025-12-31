const menubtn  = document.getElementById("menubtn");
const sidebar = document.getElementById("sidebar");

menubtn.addEventListener("click",()=>{
    sidebar.classList.toggle("left-[-100%]");
     sidebar.classList.toggle("left-0");
})


document.addEventListener("click",(e)=>{
  if(!sidebar.contains(e.target) &&!menubtn.contains(e.target)){
    sidebar.classList.add("left-[-100%]");
      sidebar.classList.remove("left-0");
  }
})

const userinput = document.getElementById("userinput");
const passwordinput = document.getElementById('passwordinput');
const loginbtn = document.getElementById("loginbtn");
const registerbtn = document.getElementById("registerbtn");
const loginform = document.getElementById("loginform");
const mainbody = document.getElementById("mainbody");
const regform = document.getElementById("regform");

mainbody.style.display = "none";

loginbtn.addEventListener("click",(e)=>{
    e.preventDefault();

    const userlog = userinput.value.trim();
    const passlog = passwordinput.value.trim();

    if(!userlog || !passlog){
        alert("please fill all the fields");
    
        return;
    }
    else if(userlog==="Chacha" && passlog==="1234"){
        loginform.style.display = "none";
        mainbody.style.display = "block";
        regform.style.display = "none"
    

    }
    userinput.value="";
    passwordinput.value="";
})



    const reguser = document.getElementById("reguser");
    const regAdmission = document.getElementById("regAdmission");
    const regschoolid = document.getElementById("regschoolid");
    const regstream = document.getElementById("regstream");
    const regpass = document.getElementById("regpass");
    const backbtn  =document.getElementById("backbtn");
    const submitbtn = document.getElementById("submitbtn");

     registerbtn.addEventListener("click",(e)=>{
    e.preventDefault();
    regform.style.display = "block"
    loginform.style.display="none"

    const reguserEl = reguser.value.trim();
    const regAdmissionEL = regAdmission.value.trim();
    const regschoolidEL = regschoolid.value.trim();
    const regstreamEl = regstream.value.trim();
    const regpassEl = regpass.value.trim();

    if(!regAdmissionEL||!reguserEl||!regschoolidEL||!regstreamEl||!regpassEl){
        return;
    }
    else if(regAdmissionEL&&reguserEl&&regschoolidEL&&regstreamEl&&regpassEl){
        alert("succes waiting to log u in");
         mainbody.style.display = "block";
         regform.style.display = "none"
         loginform.style.display = "none";
    }
    reguser.value="";
    regAdmission.value="";
    regschoolid.value="";
    regstream.value="";
    regpass.value="";
    
})
backbtn.addEventListener("click",(e)=>{
    e.preventDefault();
     loginform.style.display = "block";
     regform.style.display = "none"
      mainbody.style.display = "none";
})

const backfrommainbody = document.getElementById("backfrommainbody");

backfrommainbody.addEventListener("click",(e)=>{
    e.preventDefault();

     loginform.style.display = "block";
      mainbody.style.display = "none";
      regform.style.display = "none"
})