var ProductNameInput=document.getElementById("input1")
var nameMsg=document.getElementById("demo")



var ProductpasswordInput=document.getElementById("myinput")
var PasswordMsg=document.getElementById("myid")


var button=document.getElementById("button1")





function ValidateNameInput(){
    var text = ProductNameInput.value
    var regex = /^[A-Z][a-z]{4,10}$/

    if(regex.test(text)){
        ProductNameInput.classList.remove("is-invalid")
        ProductNameInput.classList.add("is-valid")
        nameMsg.classList.replace("d-block" ,"d-none")

    }else{

        ProductNameInput.classList.remove("is-valid")
        ProductNameInput.classList.add("is-invalid")
        nameMsg.classList.replace("d-none" ,"d-block")

    }


}



function ValidateNameInput2(){
    var text = ProductpasswordInput.value
    var regex =/^[0-9]{6}[a-zA-Z]$/

    if(regex.test(text)){
        ProductpasswordInput.classList.remove("is-invalid")
        ProductpasswordInput.classList.add("is-valid")
        PasswordMsg.classList.replace("d-block" ,"d-none")

    }else{

        ProductpasswordInput.classList.remove("is-valid")
        ProductpasswordInput.classList.add("is-invalid")
        PasswordMsg.classList.replace("d-none" ,"d-block")

    }


}





button.addEventListener("click",function(e){

  console.log(" welcome "+ ProductNameInput.value  );
  


})






















