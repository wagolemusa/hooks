import Reducers from "./Reducers";
import State from "./State";
import Useeffect from "./Useeffect";
import Useref from "./Useref";

function Home() {
  return (
    <div className="container">
      <br/><br/>
      <div className="row">
        <div className="col-md-4">
          <h2>Working State</h2>
        <State />
        </div>
        <div className="col-md-4">
          <h2>Working with Reducers</h2>
          <Reducers />
     
        </div>
        <div className="col-md-4">
        <Useeffect />
        <br/><br/><br/>
        </div>

        <hr/>
        <div className="col-md-4">
          <h2>Working with Use Ref</h2>
        <Useref/>
        </div>
      </div>
   
    </div>
  );
}

export default Home;
