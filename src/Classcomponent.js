import React , {Component} from 'react'
import "./Classcomponent.css";

class Classcomponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }


  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    if(this.state.count>-1)
    this.setState({ count: this.state.count - 1 });
else
    this.setState({count: this.state.count})

  };



  render() {
    return (
      <div className="Classcomponent">
        <h2>Class Component</h2>
        <div className="componentwrapper">
        <button onClick={this.increment}>+</button>
        {this.state.count>=0&&<h3>{this.state.count}</h3>}
      {this.state.count==-1&&<h3>{"number cannot be less than 0"}</h3>}
        <button onClick={this.decrement}>-</button>
        </div>
      </div>
    );
  }
}

export default Classcomponent;