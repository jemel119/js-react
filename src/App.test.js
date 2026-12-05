import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

const allNames = [
    'Apple',
    'Banana',
    'Carrot',
    'Broccoli',
    'Orange',
    'Spinach'
];

function selectType(label) {
    fireEvent.click(
        screen.getByRole('button', { name: /Type:/ })
    );

    fireEvent.click(
        screen.getByRole('menuitem', { name: label, exact: true })
    );
}

function expectProduce(expectedNames) {
    allNames.forEach(name => {
        const item = screen.queryByText(name, { exact: true });

        if (expectedNames.includes(name)) {
            expect(item).toBeInTheDocument();
        } else {
            expect(item).not.toBeInTheDocument();
        }
    });
}

test('renders Hello World and all six produce names', () => {
    render(<App />);

    expect(
        screen.getByRole('heading', { name: 'Hello World!' })
    ).toBeInTheDocument();

    expectProduce(allNames);
});

test('starts the counter at five and increments on each click', () => {
    render(<App />);

    expect(screen.getByText('Count: 5')).toBeInTheDocument();

    const increment = screen.getByRole('button', { name: 'Increment' });

    fireEvent.click(increment);
    expect(screen.getByText('Count: 6')).toBeInTheDocument();

    fireEvent.click(increment);
    expect(screen.getByText('Count: 7')).toBeInTheDocument();
});

test('search ignores case and surrounding spaces', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Search by name'), {
        target: { value: '  APP  ' }
    });

    expectProduce(['Apple']);
});

test('filters fruit and vegetables and restores all items', () => {
    render(<App />);

    selectType('Fruit');
    expectProduce(['Apple', 'Banana', 'Orange']);

    selectType('Vegetables');
    expectProduce(['Carrot', 'Broccoli', 'Spinach']);

    selectType('All');
    expectProduce(allNames);
});

test('combines search and type and preserves search when type changes', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Search by name'), {
        target: { value: 'app' }
    });

    selectType('Fruit');
    expectProduce(['Apple']);

    selectType('Vegetables');
    expectProduce([]);

    expect(
        screen.getByText('No matching produce.')
    ).toBeInTheDocument();

    selectType('All');
    expectProduce(['Apple']);
});

test('treats punctuation as literal search text', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Search by name'), {
        target: { value: '[' }
    });

    expectProduce([]);
    expect(screen.getByText('No matching produce.')).toBeInTheDocument();
});

test('clearing search preserves the selected type', () => {
    render(<App />);

    selectType('Vegetables');

    const search = screen.getByLabelText('Search by name');

    fireEvent.change(search, {
        target: { value: 'car' }
    });
    expectProduce(['Carrot']);

    fireEvent.change(search, {
        target: { value: '' }
    });
    expectProduce(['Carrot', 'Broccoli', 'Spinach']);
});