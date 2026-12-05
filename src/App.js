import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

const produce = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Carrot', type: 'Vegetable' },
    { name: 'Broccoli', type: 'Vegetable' },
    { name: 'Orange', type: 'Fruit' },
    { name: 'Spinach', type: 'Vegetable' }
];

class App extends Component {
    render() {
        return (
            <main className="App">
                <HelloWorld />
                <Counter />
                <FilteredList items={produce} />
            </main>
        );
    }
}

export default App;