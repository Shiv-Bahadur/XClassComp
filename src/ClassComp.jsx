import React,{Component} from "react"

class ClassComp extends Component{
    constructor(){
        super();
        this.state={
            count:0
        }
    }
    increment=()=>{
        this.setState({count:this.state.count+1})
    }
    decrement=()=>{
        this.setState({count:this.state.count-1})
    }

    render(){
        return(
            <>
            <div className="container">
                <h2>Count: {this.state.count}</h2>
                <button onClick={this.decrement}>Decrement</button>
                <button onClick={this.increment}>Increment</button>
                </div>
            </>
        )
    }
}

export default ClassComp;