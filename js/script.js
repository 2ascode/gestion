class Authentification{
  constructor(){
    this.token = ""
  }

  getToken(){
    return localStorage.getItem("token")
  }

  isAuthenticate(){
    /* const token = this.getToken()
    const pathname = window.location.pathname
    if((pathname=="/dashboard.html" && !token)||(pathname=="/product.html" && !token)){
      window.location.href = "/"
    }else if(pathname=="/" && token){
      window.location.href = "/dashboard.html"
    }else{
      window.location.href = "/"
    } */
  }

}

const authentification = new Authentification()
authentification.isAuthenticate()