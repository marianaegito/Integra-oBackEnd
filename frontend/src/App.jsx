function App() {

  // Declaração de variáveis
  let nome = "Mariana";
  let apelido = "Egito";
  let novoNome = nome.toUpperCase();

  // Criando Função

  function soma(valor1,valor2){
    return valor1 + valor2;
  }

  // Arrow function 
  const desconto = (valor3,valor4)=>{
    return valor3 - valor4
  }

  function enviar(){
    alert(`Seja Bem-Vindo ${nome}`)
  }
  return (
    <>
      <h1>Seja bem-vindo {nome} {apelido}</h1>
      <p>A soma da Função é: {soma(10,8)}</p>
      <p>O desconto da Arrow Function é: {desconto(90,30)}</p>
      <button onClick={enviar}>Clique aqui</button>
    </>
  )
}

export default App
