import React from "react";
import NavBar from "./components/NavBar";
import FaqItem from "./components/FaqItem";





function App() {

  const questionData =[
  {
    "id": 1,
    "topic": "Props & Destructuring",
    "question": "How do you pass a number or boolean prop to a React component in JSX?",
    "answer": "Wrap the value in curly braces instead of quotes, such as price={500} or inStock={true}."
  },
  {
    "id": 2,
    "topic": "Children Prop",
    "question": "What is the purpose of the special children prop in React?",
    "answer": "It allows a wrapper component to render whatever nested JSX elements are passed between its opening and closing tags."
  },
  {
    "id": 3,
    "topic": "Default Props",
    "question": "How do you define fallback values for props in modern React functional components?",
    "answer": "Use ES6 default parameter values directly in the function signature, such as function CustomButton({ label = 'Click Here' })."
  },
  {
    "id": 4,
    "topic": "Lists & Keys",
    "question": "Why is the key prop required when rendering a list with .map()?",
    "answer": "It gives each element a stable identity so React can efficiently track which items changed, were added, or were removed."
  },
  {
    "id": 5,
    "topic": "useState Hook",
    "question": "When should you pass a callback function to a state setter like setCount(prev => prev + 1)?",
    "answer": "Whenever the new state value depends directly on the previous state value, ensuring accuracy during batched updates."
  }
]

  
  return (
    <div>
      <NavBar />
      

      <div className="container-fluid">
        <div className="row">
          {
            questionData.map((elem)=><FaqItem key={elem.id} data ={elem}/>)
          }
        </div>
      </div>

    
   
     

     

    </div>
  );
}

export default App;
