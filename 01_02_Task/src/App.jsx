import Alert from "./components/Alert";
import Card from "./components/Card";


function App() {
  let userData = {
    name: "Pratyush",
    role: "Software Developer",
    location: "Odisha",
    avtarImg:
      "https://img.magnific.com/premium-vector/professional-male-avatar-profile-picture-employee-work_1322206-66523.jpg?semt=ais_hybrid&w=740&q=80",
  };
  return (
    <div>


      
      <Card data={userData} />


      

      <Alert type="success" message="Successfully applied for job ☺️!"/>
      <Alert type="warning" message="High Data usage ⚠️!"/>
      <Alert type="error" message="Network failed to fetch data ⚠️"/>

      
    </div>
  );
}

export default App;
