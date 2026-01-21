
import './App.css'

function TitleForm (props) {
return(
<h2>{props.children}</h2>
)
}


function CampoForm ({children}) {

  return (
    <fieldset>
      {children}
    </fieldset>

  )

}


function Label({children, htmlFor}){
  return(
    <label htmlFor={htmlFor}>
      {children}
    </label>
  )

}


function CampoEntrada (props) {

  return <input {...props}/>
}


function FormEvent () {

  return(
    <form className='form-evento'>
      <TitleForm>Preencha para criar um evento:</TitleForm>
      <CampoForm>
        <Label htmlFor='nome'>Qual o nome do evento?</Label>
        <input type='text' id='nome' placeholder='Summer dev hits'></input>
      </CampoForm>
    </form>
  )
}


function App() {

  return (
  
      <main>
        <header>
          <img src='/public/logo.png' alt=""></img>
        </header>
        <section>
         <img src='/public/banner.png' alt=""></img>
        </section>
        <FormEvent/>
      </main>
  
  )
}

export default App
