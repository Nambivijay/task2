function validform()
{
    let fname=document.querySelector(".firstname").value;
    let email=document.querySelector(".Email").value;
    let password=document.querySelector(".password").value;
    let conform=document.querySelector(".conformpassword").value;

    let ferror=document.querySelector(".ferror");
    let eerror=document.querySelector(".eerror");
    let perror=document.querySelector(".perror");
    let cerror=document.querySelector(".cerror");

    if(fname=="")
    {
        ferror.textContent="enter the userName";
        return false;
    }
    if(!email.includes("@") || !email.includes("."))
    {
            eerror.textContent="enter proper email address";
            return false;
    }
    if(password.length<6)
    {
        perror.textContent="enter the password at least 6 character";
        return false;
    }
    else if(password!=conform)
    {
        cerror.textContent="enter the match password";
        return false;
    }
    else{
        return true;
    }
}