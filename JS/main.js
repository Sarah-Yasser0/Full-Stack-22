

function validateData(){
    var user = document.getElementById("user").value;
    var mail = document.getElementById("mail").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class","alert alert-danger text-center");

    if(user=="" && mail=="" && pass=="" && confirm==""){
        result.innerHTML = "Enter Data";
        return false;
    }else if (user.length <3 || user.length >15){
        result.innerHTML = "Enter 3-15 character in Name";
        return false;
    }else if (mail.indexOf("@",1)==-1 || mail.indexOf(".com")==-1){
        result.innerHTML = "Enter Valid E-Mail";
        return false;
    }else if (pass==""){
        result.innerHTML = "Enter Password";
        return false;
    }else if(pass.length<8){
        result.innerHTML = "Weak Password";
        return false;
    }else if(pass != confirm){
        result.innerHTML = "Matched Password";
        return false;
    }


}