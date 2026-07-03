export const showToast = (message, type = "success") => {

  const toast = document.createElement("div");

  toast.classList.add("toast");

  if(type === "error"){
    toast.classList.add("delete");
  }else{
    toast.classList.add("success");
  }

  toast.innerText = message;

  document.body.appendChild(toast);

  setTimeout(()=>{

    toast.remove();

  },3000);

};