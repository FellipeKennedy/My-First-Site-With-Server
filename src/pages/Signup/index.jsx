import {useState, useEffect} from 'react'
import './styles.css'

function Signup() {
  const [error, setError] = useState("")
  const server = "http://localhost:4167/users/register"
  

  async function reqApi(link){
    await fetch(link, objReq).then((res)=>{
      if(res.status === 201){
        console.log("User criado!!")
      } else{
        setError("Erri na comunicação com o servidor, tente mais tarde")
      }
    })
  }
  
  
  const handleSubmit = (e) => {
    e.preventDefault(); // bloqueia o reload
    console.log("Aqui você controla os dados!");
    
    
    const email = e.target.email.value
    const password = e.target.password.value
    const objReq = {
     "method": "POST",
     "headers": {
       "Content-type": "application/json",
       "Accept": "application/json"
      },
     "body": JSON.stringify({email, password})
     }    
    
    async function reqApi(link){
      await fetch(link, objReq).then((res)=>{
        if(res.status === 201){
          console.log("User criado!!")
        } else{
          setError("Erro na comunicação com o servidor")
        }
      })
    }

    if(!email || !password){
      setError("Email ou senha nao preenchidos")
      console.log(`Error: ${error}`)
      return;
    }

    if(!email.includes("@")){
      setError("Email inválido")
      return;
    }

    if(!password.length> 8){
      setError("A senha precisa ter mas de 8 caracteres")
      return;
    } else{
      reqApi(server)
      setError("")
    }
  }

  
  
  return (
    <>
    <div>
        <form method="post" className="interface" onSubmit={handleSubmit}>
            <h1>Cadastro de Clientes</h1>
            <input placeholder="Email" name="email" type="email"/>
            <input placeholder="Password" name="password" type="password"/>
            <button>Registrar-se</button>
        
            <h3>Já Possui uma conta? <a href='/Login'>Entre já!</a></h3>
        </form>
    </div>

    
    {error && (<h1 className='ErrorMessage'>{error}</h1>)}
    </>
  )
}

export default Signup
