

function App() {
  const myElement = <h5>Hello world</h5>
  const myElement2= <h5>The result of 5 + 5 is {5 + 5}</h5>
  const name = "Derrick Diaz "
  const age = 21
  return (
   <>
   {myElement}
   {myElement2}
   <h5>Hello My name is {name}</h5>
   <h5>My age is {age} </h5>
   </>
  )
}

export default App
