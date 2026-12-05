import React, { Component } from 'react';

class Counter extends Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 5
        };
    }

    incrementCount = () => {
        this.setState(previous => ({
            count: previous.count + 1
        }));
    };

    render() {
        return (
            <section className="counter" aria-labelledby="counter-heading">
                <h2 id="counter-heading">Counter</h2>
                <p aria-live="polite">Count: {this.state.count}</p>
                <button type="button" onClick={this.incrementCount}>
                    Increment
                </button>
            </section>
        );
    }
}

export default Counter;